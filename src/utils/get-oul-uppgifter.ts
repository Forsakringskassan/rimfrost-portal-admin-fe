import { env } from "../config/env";
import { useOulStore } from "../stores/oul-store";

export async function getOulUppgifter(): Promise<void> {
  const store = useOulStore();
  store.setLoading(true);
  store.setError(null);

  try {
    const bffUrl = env.bffUrl;
    const response = await fetch(`${bffUrl}/admin/tasks`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const items = Array.isArray(data.operativa_uppgifter)
      ? data.operativa_uppgifter.filter(
          (item: { uppgiftId?: unknown }) => item?.uppgiftId != null,
        )
      : [];

    const total: number =
      typeof data.total === "number" ? data.total : items.length;
    store.setUppgiftLista(items, total);
  } catch (error) {
    store.setError("Kunde inte hämta uppgifter från OUL. Försök igen senare.");
    console.error("Error loading OUL tasks:", error);
    throw error;
  } finally {
    store.setLoading(false);
  }
}

/**
 * Hämtar om listan med operativa uppgifter, t.ex. när användaren klickar på
 * "Rimfrost Admin" och redan står på listan (PAFE-FR-04.1). Gör ingenting om
 * en hämtning redan pågår. Fel sätts i oul-store och visas i listan.
 */
export async function hamtaOmOulUppgifter(): Promise<void> {
  if (useOulStore().isLoading) {
    return;
  }
  try {
    await getOulUppgifter();
  } catch {
    // felet är redan satt i oul-store
  }
}
