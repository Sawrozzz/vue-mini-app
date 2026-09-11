# vue-mini-app

Vue 3 port of the React + Vite reference mini app. Same mini-app contract, same
screens, same SDK usage — idiomatic Vue 3 (Composition API, `<script setup>`,
vue-router, provide/inject).

## Mini-app contract

- No SDK runtime install. The host injects `window.__GSA_SDK__`; only
  `@lizuz/mini-app-types` is a devDependency for typings (`src/gov-sdk.d.ts`).
- `src/main.ts` exports `mount(container, runtime?)` returning `{ unmount() }`.
  `runtime.initialPath` is optional and honored when the host provides it
  (deep links); otherwise the hash history starts from the current hash.
- `vite build` outputs a single ES module + `dist/manifest.json`
  (`framework: "vue"`) via `src/utils/createManifest.ts`, which the host loader
  consumes.

## Scripts

```bash
npm run dev      # vite dev server (:3002) — mounts into #app, no host needed
npm run build    # vue-tsc -b && vite build  →  dist/
npm run preview  # serve the production bundle locally
```

## React → Vue mapping

| React                              | Vue equivalent                              |
| ---------------------------------- | ------------------------------------------- |
| `main.tsx` + `App.tsx`             | `main.ts` + `App.vue`                       |
| `HashRouter` + `<Routes>`          | `createWebHashHistory()` + `<RouterView>`   |
| `SDKContext` + `PlatformSDKProvider`| `plugins/sdk.ts` (`SdkKey`) + `PlatformSDKProvider.vue` |
| `usePlatformSDK()`                 | `composables/usePlatformSDK.ts` (inject)    |
| `useAppearance()`                  | `composables/useAppearance.ts` (reactive + subscribe) |
| `useT()`                           | `composables/useT.ts` (computed dictionary lookup) |
| `useHostRouter()`                  | `composables/useHostRouter.ts` + renderless `HostRouterSync.vue` |
| `ErrorBoundary` (class)            | `ErrorBoundary.vue` (`onErrorCaptured`)     |
| `NavLink`                          | `RouterLink custom` (`Sidebar.vue`)         |
| `lucide-react`                     | `lucide-vue-next` (same icon names)         |
| Sub-components in one file         | Extracted `*Card.vue` / `*Preview.vue` SFCs; element props → named slots |
| State hoisted in `MiniApp/index`   | Same: `MiniApp/index.vue` holds all state, passes per-route props via `<RouterView v-slot>` + `routeProps` |

## Notes / known deviations

- **TypeScript 5.9, not 7.x.** `vue-tsc@3` cannot run on the TS 7 native
  port (`./lib/tsc` subpath missing), so this project pins `typescript@^5.9`
  while keeping the same strict flags (`noUnusedLocals`, `verbatimModuleSyntax`,
  `erasableSyntaxOnly`).
- **`/images` and `/router` have sidebar entries but no route** — carried over
  verbatim from the original (they fall through to the catch-all redirect).
  `TabRouter.vue` is converted but unmounted for the same reason.
- **`useHostRouter` PUSH/POP approximation.** vue-router exposes no navigation-type
  API, so navigations triggered by the composable's own `goBack()` count as POPs
  and everything else as PUSHes. A raw browser-back press may emit one extra
  `router.push(true)` to the host — harmless for back-stack accounting.
- **Sidebar links must call the `RouterLink` slot's `navigate()`.** vue-router
  listens only to `popstate`, never `hashchange`, and drives the URL via
  `pushState` — so a native anchor jump changes the hash behind the router's
  back, desyncing its internal location until the next programmatic navigation
  snaps the URL back (visible as a "reset to root"). `navigate()` keeps URL,
  history state, and router in lockstep.
- Umbrella i18n dictionaries (`en/si/tam`) and static assets are copied verbatim.
