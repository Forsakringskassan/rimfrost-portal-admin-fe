import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";
import type { OperativUppgiftItem } from "../../types";
import { useOulStore } from "../oul-store";

const mockUppgift: OperativUppgiftItem = {
  uppgiftId: "a1b2c3d4-0001-0001-0001-000000000001",
  handlaggningId: "b1b2c3d4-0001-0001-0001-000000000001",
  skapad: "2025-01-10",
  status: "Ny",
  handlaggarId: null,
  planeradTill: null,
  utford: null,
  individer: [],
  regel: "RTF_MANUELL",
  beskrivning: "Test",
  verksamhetslogik: "VAB",
  roll: "Handläggning",
  url: "",
};

describe("oulStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("has correct initial state", () => {
    const store = useOulStore();
    expect(store.uppgiftLista).toEqual([]);
    expect(store.totalUppgifter).toBe(0);
    expect(store.isLoading).toBe(false);
    expect(store.error).toBeNull();
    expect(store.hasFetched).toBe(false);
    expect(store.sortAttribute).toBe("skapad");
    expect(store.sortAscending).toBe(false);
  });

  describe("setUppgiftLista", () => {
    it("replaces the list and marks hasFetched", () => {
      const store = useOulStore();
      store.setUppgiftLista([mockUppgift], 1);
      expect(store.uppgiftLista).toHaveLength(1);
      expect(store.hasFetched).toBe(true);
    });

    it("stores the total count", () => {
      const store = useOulStore();
      store.setUppgiftLista([mockUppgift], 42);
      expect(store.totalUppgifter).toBe(42);
    });

    it("clears the list when called with an empty array", () => {
      const store = useOulStore();
      store.setUppgiftLista([mockUppgift], 1);
      store.setUppgiftLista([], 0);
      expect(store.uppgiftLista).toEqual([]);
    });
  });

  describe("setLoading", () => {
    it("sets isLoading to true", () => {
      const store = useOulStore();
      store.setLoading(true);
      expect(store.isLoading).toBe(true);
    });

    it("sets isLoading to false", () => {
      const store = useOulStore();
      store.setLoading(true);
      store.setLoading(false);
      expect(store.isLoading).toBe(false);
    });
  });

  describe("setError", () => {
    it("sets error message and marks hasFetched", () => {
      const store = useOulStore();
      store.setError("something went wrong");
      expect(store.error).toBe("something went wrong");
      expect(store.hasFetched).toBe(true);
    });

    it("clears error when called with null", () => {
      const store = useOulStore();
      store.setError("oops");
      store.setError(null);
      expect(store.error).toBeNull();
    });
  });

  describe("setSort", () => {
    it("updates sortAttribute", () => {
      const store = useOulStore();
      store.setSort("regel", false);
      expect(store.sortAttribute).toBe("regel");
    });

    it("updates sortAscending", () => {
      const store = useOulStore();
      store.setSort("skapad", true);
      expect(store.sortAscending).toBe(true);
    });

    it("persists sort state across multiple calls", () => {
      const store = useOulStore();
      store.setSort("regel", true);
      store.setSort("skapad", false);
      expect(store.sortAttribute).toBe("skapad");
      expect(store.sortAscending).toBe(false);
    });
  });
});
