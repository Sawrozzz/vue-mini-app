import type {
  AppearanceState,
  LocaleState,
  ThemeState,
} from "@lizuz/mini-app-types";
import type { ComputedRef } from "vue";
import { computed, onMounted, onUnmounted, reactive } from "vue";
import { usePlatformSDK } from "./usePlatformSDK";

const DEFAULT_STATE: AppearanceState = {
  locale: { locale: "en-LK", language: "en", direction: "ltr" },
  theme: { preference: "system", mode: "light" },
};

export interface UseAppearanceResult {
  locale: ComputedRef<LocaleState>;
  theme: ComputedRef<ThemeState>;
}

export function useAppearance(): UseAppearanceResult {
  const { sdk, isReady } = usePlatformSDK();
  const state = reactive<AppearanceState>({
    ...(sdk && isReady ? sdk.appearance.state() : DEFAULT_STATE),
  });

  let unsubscribe: (() => void) | undefined;

  onMounted(() => {
    if (!sdk) return;
    Object.assign(state, sdk.appearance.state());
    unsubscribe = sdk.appearance.subscribe((next) => {
      Object.assign(state, next);
    });
  });

  onUnmounted(() => {
    unsubscribe?.();
  });

  return {
    locale: computed(() => state.locale),
    theme: computed(() => state.theme),
  };
}
