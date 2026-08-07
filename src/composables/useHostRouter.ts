

import {
  onMounted,
  onUnmounted,
  ref,
  watch,
  type WatchStopHandle,
} from "vue";
import {
  useRoute,
  useRouter,
} from "vue-router";
import { usePlatformSDK } from "./usePlatformSDK";

export const NAVIGATION_EVENTS = {
  BACK_REQUESTED: "navigation.back.requested",
  ROUTE_CHANGED: "navigation.route.changed",
} as const;

export function useHostRouter() {
  const { sdk, isReady } = usePlatformSDK();

  const router = useRouter();
  const route = useRoute();


  const depth = ref(0);

  const isPopNavigation = ref(false);

  let stopRouteWatcher: WatchStopHandle | undefined;
  let unsubscribeBackRequest: (() => void) | undefined;

  const goBack = async () => {
    const consumed = depth.value > 0;

    if (consumed) {
      isPopNavigation.value = true;
      await router.back();
    }

    if (!sdk.value?.navigation.router) {
      return;
    }

    await sdk.value.navigation.router.back(consumed);
  };


  const setup = () => {
    if (stopRouteWatcher) {
      return;
    }

    let previousPath = route.fullPath;

    stopRouteWatcher = watch(
      () => route.fullPath,
      async (currentPath) => {
        const navigationType = isPopNavigation.value
          ? "POP"
          : "PUSH";

        isPopNavigation.value = false;

        if (navigationType === "PUSH") {
          depth.value += 1;
        } else if (navigationType === "POP") {
          depth.value = Math.max(0, depth.value - 1);
        }

        const previous = previousPath;
        previousPath = currentPath;

        if (!sdk.value) {
          return;
        }


        sdk.value.emit(NAVIGATION_EVENTS.ROUTE_CHANGED, {
          previous,
          current: currentPath,
          canGoBack: depth.value > 0,
        });

        if (
          navigationType === "PUSH" &&
          sdk.value.navigation.router
        ) {
          await sdk.value.navigation.router.push(true);
        }
      },
    );

    unsubscribeBackRequest = sdk.value?.on(
      NAVIGATION_EVENTS.BACK_REQUESTED,
      () => {
        void goBack();
      },
    );
  };

  onMounted(() => {
    void router.isReady().then(() => {
      if (!isReady.value) {
        return;
      }
      setup();
    });
  });

  onUnmounted(() => {
    stopRouteWatcher?.();
    unsubscribeBackRequest?.();
  });

  return {
    goBack,
    canGoBack: depth,
  };
}
