import "./index.css";
import { createApp } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import App from "./App.vue";
import MiniApp from "./components/MiniApp/MiniApp.vue";

export const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: "/:tab?",
      component: MiniApp,
    },
  ],
});

export function mount(
  container: HTMLElement,
  runtime?: { initialPath?: string },
) {
  if (runtime?.initialPath) {
    void router.replace(`/${String(runtime.initialPath).replace(/^\/+/, "")}`);
  }

  const app = createApp(App);
  app.use(router);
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
