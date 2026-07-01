/**
 * Unified env access.
 *
 * - In `astro dev` (Vite) and at build time, values come from `import.meta.env`
 *   (loaded from `.env`).
 * - On Cloudflare at runtime, server-only secrets live on
 *   `Astro.locals.runtime.env`, not `import.meta.env`. Runtime values take
 *   precedence when present.
 */
export function getEnv(locals?: Partial<App.Locals>): ImportMetaEnv {
  const runtimeEnv =
    (locals as {runtime?: {env?: Record<string, string>}} | undefined)?.runtime
      ?.env ?? {};
  return {...import.meta.env, ...runtimeEnv} as ImportMetaEnv;
}
