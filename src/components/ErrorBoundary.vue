<script setup lang="ts">
import { onErrorCaptured, ref } from "vue";
import type { ErrorDetails } from "../utils/errorDetails";
import { parseErrorDetails } from "../utils/errorDetails";
import LoadError from "./LoadError.vue";

const details = ref<ErrorDetails | null>(null);

onErrorCaptured((error) => {
  console.error(
    "ErrorBoundary caught an error:",
    error,
  );
  details.value = parseErrorDetails(
    error instanceof Error ? error : new Error(String(error)),
  );
  // Stop propagation: this boundary renders the fallback itself.
  return false;
});
</script>

<template>
  <LoadError v-if="details" :details="details" />
  <slot v-else />
</template>
