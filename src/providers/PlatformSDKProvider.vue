<script setup lang="ts">
import { defineComponent, h, onBeforeUnmount, onMounted, provide, ref } from "vue";
import { SDK_CONTEXT_KEY } from "../context/sdkContext";
import { retry } from "../utils/retry";
import LoadError from "../components/LoadError.vue";
import { useHostRouter } from "../composables/useHostRouter";

type Phase = "loading" | "ready" | "error";

const phase = ref<Phase>("loading");
const sdk = ref<MiniAppSdk | null>(null);
const user = ref<SdkPlatformUser | null>(null);
const isReady = ref(false);
const error = ref<Error | null>(null);

provide(SDK_CONTEXT_KEY, { sdk, user, isReady, error });

/**
 * Bridge component that runs host-router wiring as a child of the
 * provider so it can inject the SDK context (inject can't see the
 * provider's own provide).
 */
const HostRouterBridge = defineComponent({
  name: "HostRouterBridge",
  setup(_, { slots }) {
    useHostRouter();
    return () => slots.default?.();
  },
});

function getSDK() {
  const instance = window.__GSA_SDK__ ?? null;
  if (!instance) throw new Error("SDK not available");
  return instance;
}

const controller = new AbortController();

onMounted(async () => {
  try {
    const instance = await retry(() => getSDK(), {
      maxAttempts: 10,
      delayMs: 200,
      signal: controller.signal,
    });
    const platformUser = await instance.auth.getUser();
    if (controller.signal.aborted) return;

    sdk.value = instance;
    user.value = platformUser ?? null;
    isReady.value = true;
    phase.value = "ready";
  } catch (err) {
    if (controller.signal.aborted) return;

    error.value =
      err instanceof Error ? err : new Error("SDK initialization failed");
    phase.value = "error";
  }
});

onBeforeUnmount(() => controller.abort());
</script>

<template>
  <LoadError v-if="phase === 'error'" :message="error?.message" />
  <div
    v-else-if="phase === 'loading'"
    class="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas"
  >
    <div
      class="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-brand-500"
    />
    <p class="text-sm text-ink-500">Connecting to platform...</p>
  </div>
  <HostRouterBridge v-else>
    <slot />
  </HostRouterBridge>
</template>