<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import type { SortOrder } from "@fkui/vue";
import {
  FButton,
  FConfirmModal,
  FInteractiveTable,
  FLoader,
  FSortFilterDataset,
  FTableButton,
  FTableColumn,
  useModal,
} from "@fkui/vue";
import { useOulStore } from "../stores/oul-store";
import type { HandlaggarId, Handlaggare, OperativUppgiftItem } from "../types";
import { getHandlaggare, handlaggareKey } from "../utils/get-handlaggare";
import { getOulUppgifter } from "../utils/get-oul-uppgifter";
import { unassignUppgift } from "../utils/unassign-uppgift";
import { SidBlockedError, updateUppgift } from "../utils/update-uppgift";
import FlyttaHandlaggareModal from "./FlyttaHandlaggareModal.vue";

const store = useOulStore();
const { openModal } = useModal();

const unassigningIds = ref(new Set<string>());
const unassignError = ref<string | null>(null);
const moveError = ref<string | null>(null);
const movingUppgiftId = ref<string | null>(null);
const handlaggareLista = ref<Handlaggare[]>([]);

async function handleUnassign(row: OperativUppgiftItem): Promise<void> {
  unassignError.value = null;
  unassigningIds.value.add(row.uppgiftId);
  try {
    const updated = await unassignUppgift(row.uppgiftId);
    if (updated) {
      store.updateUppgift(updated);
    }
  } catch {
    unassignError.value = `Kunde inte lägga tillbaka uppgift ${row.uppgiftId.slice(-8)}.`;
  } finally {
    unassigningIds.value.delete(row.uppgiftId);
  }
}

function handleStartMove(row: OperativUppgiftItem): void {
  moveError.value = null;
  movingUppgiftId.value = row.uppgiftId;
}

function handleCancelMove(): void {
  movingUppgiftId.value = null;
}

async function handleConfirmMove(handlaggarId: HandlaggarId): Promise<void> {
  const uppgiftId = movingUppgiftId.value;
  if (!uppgiftId) {
    return;
  }
  movingUppgiftId.value = null;
  moveError.value = null;
  try {
    const updated = await updateUppgift(uppgiftId, { handlaggarId });
    if (updated) {
      store.updateUppgift(updated);
    }
  } catch (err) {
    if (err instanceof SidBlockedError) {
      await visaSidNekadModal(err.message);
      return;
    }
    moveError.value = `Kunde inte flytta uppgift ${uppgiftId.slice(-8)}.`;
  }
}

/**
 * En SID-nekad flytt visas i ett modalt fönster i stället för som en rad
 * text ovanför tabellen, som lätt missas (PAFE-FR-01.8). Uppgiften och
 * listan lämnas orörda.
 */
async function visaSidNekadModal(text: string): Promise<void> {
  await openModal(FConfirmModal, {
    props: {
      heading: "Flytten kunde inte genomföras",
      content: text,
      buttons: [{ label: "OK", event: "confirm", type: "primary" }],
    },
  });
}

async function laddaHandlaggare(): Promise<void> {
  try {
    handlaggareLista.value = await getHandlaggare();
  } catch {
    // handläggarnamn faller tillbaka på identitetsvärdet, se handlaggareLabel
  }
}

async function forsokIgen(): Promise<void> {
  try {
    await getOulUppgifter();
  } catch {
    // felet är redan satt i oul-store
    return;
  }
  // Hängde BFF:en vid start misslyckades även handläggarlistan; hämta den igen.
  if (handlaggareLista.value.length === 0) {
    await laddaHandlaggare();
  }
}

function formatDate(dateString: string): string {
  if (!dateString) {
    return "—";
  }
  return new Date(dateString).toLocaleString("sv-SE", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

function handlaggareLabel(item: OperativUppgiftItem): string {
  if (!item.handlaggarId) {
    return "—";
  }
  const key = handlaggareKey(item.handlaggarId);
  const match = handlaggareLista.value.find(
    (h) => handlaggareKey(h.handlaggarId) === key,
  );
  return match
    ? `${match.fornamn} ${match.efternamn}`
    : item.handlaggarId.varde;
}

function onSortChange(sortState: SortOrder) {
  store.setSort(String(sortState.attribute), sortState.ascending);
}

const sortableUppgiftLista = computed(() =>
  store.uppgiftLista.map((item) => ({
    ...item,
    handlaggarLabel: handlaggareLabel(item),
  })),
);

const movingUppgift = computed(() =>
  store.uppgiftLista.find((item) => item.uppgiftId === movingUppgiftId.value),
);

const visaTabell = computed(
  () =>
    !store.isLoading &&
    !store.error &&
    store.hasFetched &&
    store.totalUppgifter <= store.uppgiftLista.length,
);

// Vid omhämtning (t.ex. klick på "Rimfrost Admin") ska gamla fel från
// flytt och avtilldelning inte ligga kvar över den nya listan.
watch(
  () => store.isLoading,
  (laddar) => {
    if (!laddar) {
      return;
    }

    unassignError.value = null;
    moveError.value = null;
  },
);

onMounted(async () => {
  if (!store.hasFetched) {
    try {
      await getOulUppgifter();
    } catch {
      // error already set in store
    }
  }
  await laddaHandlaggare();
});
</script>

<template>
  <div class="oul-uppgift-lista">
    <h1 v-if="!visaTabell" id="main-title" class="h1">Operativa uppgifter</h1>

    <f-loader
      :show="store.isLoading"
      :delay="true"
      style="margin-top: 15vh; display: block"
    >
      Hämtar uppgifter...
    </f-loader>

    <div v-if="store.error && !store.isLoading" class="hamtningsfel">
      <p class="error-message">{{ store.error }}</p>
      <FButton
        type="button"
        variant="primary"
        size="medium"
        @click="forsokIgen"
      >
        Försök igen
      </FButton>
    </div>

    <FlyttaHandlaggareModal
      v-if="movingUppgiftId"
      :current-handlaggar-id="movingUppgift?.handlaggarId ?? null"
      @confirm="handleConfirmMove"
      @cancel="handleCancelMove"
    />

    <template v-if="!store.isLoading && !store.error && store.hasFetched">
      <p v-if="store.uppgiftLista.length === 0" class="body">
        Inga uppgifter hittades i OUL.
      </p>

      <p
        v-if="store.totalUppgifter > store.uppgiftLista.length"
        class="truncation-warning"
      >
        Visar {{ store.uppgiftLista.length }} av
        {{ store.totalUppgifter }} uppgifter. Kontakta administratören för att
        justera hämtningsgränsen.
      </p>

      <FSortFilterDataset
        v-if="visaTabell"
        :data="sortableUppgiftLista"
        :show-sort="false"
        :sortable-attributes="{
          skapad: 'Skapad',
          regel: 'Regeltyp',
          status: 'Status',
          roll: 'Roll',
          handlaggarLabel: 'Handläggare',
        }"
        :default-sort-attribute="store.sortAttribute"
        :default-sort-ascending="store.sortAscending"
        @used-sort-attributes="onSortChange"
      >
        <template #header="{ slotClass }">
          <h1 id="main-title" class="h1" :class="slotClass">
            Operativa uppgifter
          </h1>
        </template>
        <template #default="{ sortFilterResult }">
          <p v-if="unassignError" class="error-message">{{ unassignError }}</p>
          <p v-if="moveError" class="error-message">{{ moveError }}</p>
          <FInteractiveTable :rows="sortFilterResult" key-attribute="uppgiftId">
            <template #default="{ row }">
              <FTableColumn name="handlaggningId" title="ID" shrink>
                <span class="id-cell" :title="row.handlaggningId">
                  {{ row.handlaggningId.slice(-8) }}
                </span>
              </FTableColumn>
              <FTableColumn name="status" title="Status" sortable>
                <span
                  :class="`status-badge status-badge--${row.status?.toLowerCase() ?? 'okand'}`"
                >
                  {{ row.status }}
                </span>
              </FTableColumn>
              <FTableColumn name="regel" title="Regel" sortable>
                {{ row.regel }}
              </FTableColumn>
              <FTableColumn name="roll" title="Roll" sortable>
                {{ row.roll }}
              </FTableColumn>
              <FTableColumn name="skapad" title="Skapad" sortable>
                {{ formatDate(row.skapad) }}
              </FTableColumn>
              <FTableColumn name="handlaggarLabel" title="Handläggare" sortable>
                {{ row.handlaggarLabel }}
              </FTableColumn>
              <FTableColumn name="actions" title="Åtgärder" shrink>
                <FTableButton
                  v-if="row.handlaggarId"
                  label
                  @click="handleStartMove(row)"
                >
                  Flytta till handläggare
                </FTableButton>
                <FTableButton
                  v-if="row.handlaggarId"
                  label
                  @click="handleUnassign(row)"
                >
                  {{
                    unassigningIds.has(row.uppgiftId)
                      ? "Lägger tillbaka..."
                      : "Ta bort handläggare"
                  }}
                </FTableButton>
              </FTableColumn>
            </template>
          </FInteractiveTable>
        </template>
      </FSortFilterDataset>
    </template>
  </div>
</template>

<style scoped>
.oul-uppgift-lista {
  padding: 1.5rem 2rem;
}

/* Title and search share a row; equal margins keep them vertically
   centred (same approach as SorteringsordningarVy). Below 640px the
   row stacks and keeps FKUI defaults. */
@media (min-width: 640px) {
  .oul-uppgift-lista :deep(.sort-filter-dataset__toolbar__header),
  .oul-uppgift-lista :deep(.text-field--inline) {
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
  }
}

.id-cell {
  font-family: monospace;
  font-size: 0.8rem;
  color: #666;
}

.status-badge {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  border-radius: 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.status-badge--ny {
  background-color: #d4edda;
  color: #155724;
}

.status-badge--tilldelad {
  background-color: #cce5ff;
  color: #004085;
}

.status-badge--avslutad {
  background-color: #e2e3e5;
  color: #383d41;
}

.status-badge--avbruten {
  background-color: #f8d7da;
  color: #721c24;
}

.truncation-warning {
  color: #856404;
  background-color: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 0.25rem;
  padding: 0.5rem 0.75rem;
  margin-bottom: 1rem;
}

.error-message {
  color: red;
  padding: 0.5rem 0;
}

.hamtningsfel {
  margin-top: 1rem;
}
</style>
