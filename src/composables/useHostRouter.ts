import { onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { usePlatformSDK } from "./usePlatformSDK";

export const NAVIGATION_EVENTS = {
  BACK_REQUESTED: "navigation.back.requested",
  ROUTE_CHANGED: "navigation.route.changed",
} as const;

function isRootPath(path: string): boolean {
  return path === "/" || path === "";
}

export function useHostRouter() {
  const { sdk, isReady } = usePlatformSDK();

  const route = useRoute();
  const router = useRouter();

  // vue-router has no navigation-type API, so PUSH vs POP is approximated:
  // navigations triggered by our own goBack() are POPs, everything else
  // (links, pushes, first mount) is treated as a PUSH. A raw browser-back
  // press is misclassified as a PUSH and may emit one extra router.push(true)
  // to the host — harmless for host back-stack accounting. The flag is
  // consumed and cleared by the route watcher, so classification is
  // deterministic (no timers involved).
  let popping = false;
  const initialized = ref(false);
  const previousPath = ref(route.path);

  function emitRouteChanged(previous: string, current: string) {
    const canGoBack = !isRootPath(current);
    sdk.emit(NAVIGATION_EVENTS.ROUTE_CHANGED, {
      previous,
      current,
      canGoBack,
    });
    previousPath.value = current;
    return canGoBack;
  }

  function syncCurrent(first: boolean, isPop = false) {
    const current = route.path;
    if (!sdk) return;
    if (first) {
      previousPath.value = current;
      // Sync host immediately on first mount if not at root (e.g. deep link)
      if (!isRootPath(current)) {
        emitRouteChanged(current, current);
        // Guard: don't crash if the mobile host hasn't
        // implemented the router bridge.
        void sdk.navigation.router?.push?.(true);
      }
      return;
    }
    emitRouteChanged(previousPath.value, current);
    // Mobile hosts may not implement sdk.navigation.router; guard so that
    // the absence of a router bridge on the host does not crash rendering.
    // POPs never push: the host already counted this entry on the way in.
    if (!isRootPath(current) && !isPop) {
      void sdk.navigation.router?.push?.(true);
    }
  }

  async function goBack() {
    // Read at call time: any non-root pathname means the mini-app has
    // somewhere to go back to.
    const consumed = !isRootPath(route.path);
    // Guard: some mobile hosts don't implement the back bridge, so the
    // optional chain keeps both web and mobile from crashing.
    await sdk?.navigation.router?.back?.(consumed);
    if (consumed) {
      // Mark the in-flight navigation as a POP. The route watcher consumes
      // and clears the flag, so classification is deterministic — no timers.
      popping = true;
      router.back();
    }
  }

  // First-mount sync (mirrors the first-navigation branch).
  onMounted(() => {
    syncCurrent(true);
    initialized.value = true;
  });

  // Keep the host's back-button policy in sync with this app's history,
  // otherwise the host never knows a route was pushed and exits on back.
  watch(
    () => route.fullPath,
    () => {
      if (!initialized.value) return;
      const wasPop = popping;
      popping = false;
      syncCurrent(false, wasPop);
    },
  );

  // Sync host when SDK becomes ready — pushes that happened before the
  // bridge was ready never informed the host.
  watch(
    () => isReady,
    (ready) => {
      if (!ready || !sdk) return;
      if (!isRootPath(route.path)) {
        emitRouteChanged(previousPath.value, route.path);
        void sdk.navigation.router?.push?.(true);
      }
    },
  );

  let offBackRequested: (() => void) | undefined;
  onMounted(() => {
    if (!sdk || !isReady) return;
    const off = sdk.on(NAVIGATION_EVENTS.BACK_REQUESTED, () => {
      void goBack();
    });
    if (typeof off === "function") offBackRequested = off;
  });

  onUnmounted(() => {
    offBackRequested?.();
  });

  return { goBack };
}
