import { afterEach, describe, expect, it, vi } from "vitest";

async function laddaEnv(runtime: Record<string, unknown>) {
  vi.resetModules();
  vi.stubGlobal("__PORTAL_ADMIN_FE_ENV__", runtime);
  const { env } = await import("../env");
  return env;
}

describe("env.requestTimeoutMs", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("defaults to 15 seconds", async () => {
    vi.stubEnv("VITE_REQUEST_TIMEOUT_MS", "");
    const env = await laddaEnv({});
    expect(env.requestTimeoutMs).toBe(15_000);
  });

  it("uses RUNTIME_REQUEST_TIMEOUT_MS from runtime-config.js", async () => {
    const env = await laddaEnv({ RUNTIME_REQUEST_TIMEOUT_MS: "5000" });
    expect(env.requestTimeoutMs).toBe(5000);
  });

  it("uses VITE_REQUEST_TIMEOUT_MS when no runtime value is set", async () => {
    vi.stubEnv("VITE_REQUEST_TIMEOUT_MS", "8000");
    const env = await laddaEnv({});
    expect(env.requestTimeoutMs).toBe(8000);
  });

  it.each(["abc", "0", "-1"])(
    "falls back to 15 seconds for the invalid value %s",
    async (varde) => {
      const env = await laddaEnv({ RUNTIME_REQUEST_TIMEOUT_MS: varde });
      expect(env.requestTimeoutMs).toBe(15_000);
    },
  );
});
