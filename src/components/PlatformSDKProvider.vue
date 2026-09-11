<script setup lang="ts">
import { onUnmounted, provide, reactive } from "vue";
import type { SdkState } from "../plugins/sdk";
import { SdkKey } from "../plugins/sdk";
import { retry } from "../utils/retry";
import HostRouterSync from "./HostRouterSync.vue";
import LoadError from "./LoadError.vue";

const state = reactive<SdkState>({
  sdk: null,
  user: null,
  isReady: false,
  error: null,
});

provide(SdkKey, state);

function getSDK(): MiniAppSdk {
  const instance = window.__GSA_SDK__ ?? null;
  if (!instance) throw new Error("SDK not available");
  return instance;
}

const controller = new AbortController();

async function init() {
  try {
    const instance = await retry(() => getSDK(), {
      maxAttempts: 30,
      delayMs: 500,
      signal: controller.signal,
    });
    await new Promise<void>((res) => {
      if (window.__GSA_SDK__) return res();
      window.addEventListener("__GSA_SDK_READY__", () => res(), {
        once: true,
      });
    });
    const user = await instance.auth.getUser();
    if (!controller.signal.aborted) {
      state.sdk = instance;
      state.user = user ?? null;
      state.isReady = true;
    }
  } catch (error) {
    if (!controller.signal.aborted) {
      state.error =
        error instanceof Error
          ? error
          : new Error("SDK initialization failed");
    }
  }
}

void init();

onUnmounted(() => {
  controller.abort();
});
</script>

<template>
  <LoadError v-if="state.error" :message="state.error.message" />
  <div v-else-if="!state.isReady">Connecting to platform...</div>
  <template v-else>
    <HostRouterSync />
    <slot />
  </template>
</template>
