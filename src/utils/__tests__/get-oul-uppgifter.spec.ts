import { createPinia, setActivePinia } from "pinia";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useOulStore } from "../../stores/oul-store";
import {
  TIDSGRANS_MEDDELANDE,
  getOulUppgifter,
  hamtaOmOulUppgifter,
} from "../get-oul-uppgifter";

const mockItem = {
  uppgiftId: "test-001",
  handlaggningId: "h-001",
  skapad: "2025-01-10T08:00:00Z",
  status: "Ny",
  handlaggarId: null,
  planeradTill: "",
  utford: "",
  individer: [],
  regel: "RTF_MANUELL",
  beskrivning: "Test",
  verksamhetslogik: "VAB",
  roll: "Handläggning",
  url: "",
};

function mockFetch(data: unknown, ok = true) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok,
      status: ok ? 200 : 500,
      json: () => Promise.resolve(data),
    }),
  );
}

describe("getOulUppgifter", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("populates the store with items on success", async () => {
    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 1, operativa_uppgifter: [mockItem] });
    const store = useOulStore();
    await getOulUppgifter();
    expect(store.uppgiftLista).toHaveLength(1);
    expect(store.uppgiftLista[0].uppgiftId).toBe("test-001");
    expect(store.totalUppgifter).toBe(1);
  });

  it("filters out items missing uppgiftId", async () => {
    mockFetch({
      total: 2,
      // eslint-disable-next-line camelcase -- API uses snake_case
      operativa_uppgifter: [mockItem, { handlaggningId: "no-id" }],
    });
    const store = useOulStore();
    await getOulUppgifter();
    expect(store.uppgiftLista).toHaveLength(1);
  });

  it("handles an empty list", async () => {
    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 0, operativa_uppgifter: [] });
    const store = useOulStore();
    await getOulUppgifter();
    expect(store.uppgiftLista).toEqual([]);
    expect(store.error).toBeNull();
  });

  it("sets error on HTTP error response", async () => {
    mockFetch({}, false);
    const store = useOulStore();
    await expect(getOulUppgifter()).rejects.toThrow();
    expect(store.error).not.toBeNull();
    expect(store.uppgiftLista).toEqual([]);
  });

  it("sets error on network failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new TypeError("Failed to fetch")),
    );
    const store = useOulStore();
    await expect(getOulUppgifter()).rejects.toThrow();
    expect(store.error).not.toBeNull();
  });

  it("clears a previous error on successful fetch", async () => {
    mockFetch({}, false);
    const store = useOulStore();
    await getOulUppgifter().catch(() => undefined);
    expect(store.error).not.toBeNull();

    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 1, operativa_uppgifter: [mockItem] });
    await getOulUppgifter();
    expect(store.error).toBeNull();
  });

  it("sets isLoading to false when done", async () => {
    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 0, operativa_uppgifter: [] });
    const store = useOulStore();
    await getOulUppgifter();
    expect(store.isLoading).toBe(false);
  });

  it("passes an AbortSignal so the request can time out", async () => {
    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 0, operativa_uppgifter: [] });
    await getOulUppgifter();
    const init = vi.mocked(fetch).mock.calls[0][1];
    expect(init?.signal).toBeInstanceOf(AbortSignal);
  });

  it("shows a timeout message when the request times out", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockRejectedValue(
          new DOMException("signal timed out", "TimeoutError"),
        ),
    );
    const store = useOulStore();
    await expect(getOulUppgifter()).rejects.toThrow();
    expect(store.error).toBe(TIDSGRANS_MEDDELANDE);
    expect(store.isLoading).toBe(false);
  });
});

describe("hamtaOmOulUppgifter", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("fetches the list again even when it has already been fetched", async () => {
    // eslint-disable-next-line camelcase -- API uses snake_case
    mockFetch({ total: 1, operativa_uppgifter: [mockItem] });
    const store = useOulStore();
    await getOulUppgifter();
    await hamtaOmOulUppgifter();
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(store.uppgiftLista).toHaveLength(1);
  });

  it("does nothing while a fetch is already in progress", async () => {
    mockFetch({});
    const store = useOulStore();
    store.setLoading(true);
    await hamtaOmOulUppgifter();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("does not throw when the fetch fails, and sets the error in the store", async () => {
    mockFetch({}, false);
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const store = useOulStore();
    await expect(hamtaOmOulUppgifter()).resolves.toBeUndefined();
    expect(store.error).not.toBeNull();
  });
});
