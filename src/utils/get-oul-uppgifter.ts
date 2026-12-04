import { env } from "../config/env";
import { useOulStore } from "../stores/oul-store";

export const TIDSGRANS_MEDDELANDE =
  "Det tog för lång tid att få svar från OUL.";

function isTimeout(error: unknown): boolean {
  return error instanceof DOMException && error.name === "TimeoutError";
}

export async function getOulUppgifter(): Promise<void> {
  const store = useOulStore();
  store.setLoading(true);
  store.setError(null);

  try {
    const bffUrl = env.bffUrl;
    const response = await fetch(`${bffUrl}/admin/tasks`, {
      signal: AbortSignal.timeout(env.requestTimeoutMs),
    });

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
    store.setError(
      isTimeout(error)
        ? TIDSGRANS_MEDDELANDE
        : "Kunde inte hämta uppgifter från OUL.",
    );
    console.error("Error loading OUL tasks:", error);
    throw error;
  } finally {
    store.setLoading(false);
  }
}
