import { createApp } from "vue";
import App from "./App.vue";
import "./index.css";
import { createMiniAppRouter } from "./router";

/** Sets the initial hash so the hash history starts at the host-provided path. */
function applyInitialHash(initialPath?: string) {
  if (!initialPath) return;
  const normalized = initialPath.startsWith("/")
    ? initialPath
    : `/${initialPath}`;
  if (
    !window.location.hash ||
    window.location.hash === "#" ||
    !window.location.hash.startsWith("#/")
  ) {
    window.location.replace(`#${normalized}`);
  }
  // If the host already set the hash (e.g. deep link), leave it alone.
}

export function mount(
  container: HTMLElement,
  runtime?: { initialPath?: string },
) {
  // Seed the hash BEFORE the router is installed: vue-router snapshots the
  // start location at install/mount, so a host-provided initialPath applied
  // afterwards would be overwritten by the initial navigation resolving to /.
  applyInitialHash(runtime?.initialPath);

  const app = createApp(App);
  const router = createMiniAppRouter();
  app.use(router);
  app.mount(container);

  return {
    unmount() {
      app.unmount();
    },
  };
}

// Dev-only bootstrap so `vite dev` / `vite preview` render without a host.
// The branch is statically false in the production library build.
if (import.meta.env.DEV) {
  const el = document.getElementById("app");
  if (el) mount(el);
}
