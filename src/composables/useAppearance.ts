import { computed, onScopeDispose, ref, watch, type ComputedRef } from "vue";
import { usePlatformSDK } from "./usePlatformSDK";
import type {
  AppearanceState,
  LocaleState,
  ThemeState,
} from "@lizuz/mini-app-types";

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

  const state = ref<AppearanceState>(
    sdk.value && isReady.value ? sdk.value.appearance.state() : DEFAULT_STATE,
  );

  let unsubscribe: (() => void) | null = null;

  const stop = () => {
    unsubscribe?.();
    unsubscribe = null;
  };

  watch(
    [sdk, isReady],
    ([instance]) => {
      stop();
      if (!instance) return;
      state.value = instance.appearance.state();
      unsubscribe = instance.appearance.subscribe((next) => {
        state.value = next;
      });
    },
    { immediate: true },
  );

  onScopeDispose(stop);

  return {
    locale: computed(() => state.value.locale),
    theme: computed(() => state.value.theme),
  };
}
