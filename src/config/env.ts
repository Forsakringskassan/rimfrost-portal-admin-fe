// eslint-disable-next-line @typescript-eslint/no-explicit-any -- window.__PORTAL_ADMIN_FE_ENV__ is injected at runtime via runtime-config.js and has no type definition
const runtimeEnv = (window as any).__PORTAL_ADMIN_FE_ENV__ ?? {};

const STANDARD_TIDSGRANS_MS = 15_000;

/**
 * Tidsgräns i millisekunder för hämtning av uppgiftslistan (GET /admin/tasks).
 * Övriga BFF-anrop har ännu ingen tidsgräns. Ogiltiga värden (inte ett
 * positivt tal) ger standardvärdet 15 s.
 */
function tidsgransMs(): number {
  const varde = Number(
    runtimeEnv.RUNTIME_REQUEST_TIMEOUT_MS ??
      import.meta.env.VITE_REQUEST_TIMEOUT_MS,
  );
  return Number.isFinite(varde) && varde > 0 ? varde : STANDARD_TIDSGRANS_MS;
}

/**
 * Centralized environment configuration.
 *
 * In development (npm run dev): values come from VITE_* in .env via Vite.
 * In containers: RUNTIME_* values are set via a mounted runtime-config.js
 * (ConfigMap in OpenShift, volume mount in Docker) and take precedence.
 *
 * Namespaced (not window._env_): if this app is ever loaded as a Module
 * Federation remote/host alongside others, a shared global would let its
 * config leak into — or be clobbered by — theirs.
 */
export const env = {
  bffUrl: runtimeEnv.RUNTIME_BFF_URL || import.meta.env.VITE_BFF_URL || "",
  requestTimeoutMs: tidsgransMs(),
};
