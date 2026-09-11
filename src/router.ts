import type { RouteRecordRaw, Router } from "vue-router";
import { createRouter, createWebHashHistory } from "vue-router";
import TabBiometric from "./components/TabBiometric.vue";
import TabCamera from "./components/TabCamera.vue";
import TabChat from "./components/TabChat.vue";
import TabContacts from "./components/TabContacts.vue";
import TabDownload from "./components/TabDownload.vue";
import TabFiles from "./components/TabFiles.vue";
import TabGallery from "./components/TabGallery.vue";
import TabHome from "./components/TabHome.vue";
import TabLocation from "./components/TabLocation.vue";
import TabTestApi from "./components/TabTestApi.vue";

// Mirrors the <Routes> table of the React original: /images and /router have
// sidebar entries but no route, so they fall through to the catch-all.
const routes: RouteRecordRaw[] = [
  { path: "/", component: TabHome },
  { path: "/test-api", component: TabTestApi },
  { path: "/chat", component: TabChat },
  { path: "/location", component: TabLocation },
  { path: "/camera", component: TabCamera },
  { path: "/gallery", component: TabGallery },
  { path: "/files", component: TabFiles },
  { path: "/download", component: TabDownload },
  { path: "/contact", component: TabContacts },
  { path: "/biometric", component: TabBiometric },
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

export function createMiniAppRouter(): Router {
  // Created per mount() call: the host may mount, unmount, and remount the
  // mini app, and a router instance must not be shared across Vue apps.
  return createRouter({
    history: createWebHashHistory(),
    routes,
  });
}
