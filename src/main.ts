import "./index.css";
import { createApp } from "vue";
import App from "./App.vue";

export function mount(
  container: HTMLElement,
  runtime?: { initialPath?: string },
) {
  const app = createApp(App, { initialPath: runtime?.initialPath });
  app.mount(container);
  (container as any).__vue_app__ = app;

  return {
    unmount() {
      app.unmount();
      delete (container as any).__vue_app__;
    },
  };
}

export function unmount(container: HTMLElement) {
  (container as any).__vue_app__?.unmount();
  delete (container as any).__vue_app__;
}

// Standalone dev server: mount into #app so `pnpm dev` renders the mini app.
if (import.meta.env.DEV) {
  const root = document.getElementById("app");
  if (root) mount(root, { initialPath: window.location.hash.slice(1) });
}
