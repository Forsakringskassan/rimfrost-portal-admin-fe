<script setup lang="ts">
import {
  FLayoutApplicationTemplate,
  FLayoutLeftPanel,
  FPageHeader,
} from "@fkui/vue";
import { RouterLink, useRoute } from "vue-router";
import AdminSektioner from "./components/AdminSektioner.vue";
import { useOulStore } from "./stores/oul-store";
import { getOulUppgifter } from "./utils/get-oul-uppgifter";

const route = useRoute();
const oulStore = useOulStore();

/**
 * RouterLink gör ingenting när man klickar på den route som redan är aktiv,
 * och listan cachas i oul-store. Står man redan på listan hämtas den därför
 * om här, så att klicket alltid ger ett synligt resultat (PAFE-FR-04.1).
 */
function onHemlankKlick(event: MouseEvent): void {
  const oppnasISeparatFlik =
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;
  if (oppnasISeparatFlik || route.name !== "operativa-uppgifter") {
    return;
  }
  if (oulStore.isLoading) {
    return;
  }
  getOulUppgifter().catch(() => {
    // felet är redan satt i oul-store och visas i listan
  });
}
</script>

<template>
  <f-layout-application-template>
    <template #header>
      <f-page-header skip-link="main-title">
        <RouterLink
          to="/operativa-uppgifter"
          class="hemlank"
          @click="onHemlankKlick"
        >
          Rimfrost Admin
        </RouterLink>
      </f-page-header>
    </template>

    <f-layout-left-panel>
      <template #heading>
        <h3 class="h3">Administration</h3>
      </template>

      <template #content>
        <AdminSektioner />
      </template>

      <router-view />
    </f-layout-left-panel>

    <template #footer>
      <div></div>
    </template>
  </f-layout-application-template>
</template>

<style scoped>
.hemlank {
  font-weight: bold;
  font-size: 1.25rem;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}

.hemlank:hover {
  text-decoration: underline;
}

.hemlank:focus-visible {
  outline: 2px solid currentcolor;
  outline-offset: 2px;
  border-radius: 2px;
}
</style>
