<script setup lang="ts">
import { TriangleAlert } from "lucide-vue-next";

withDefaults(defineProps<{ message?: string }>(), {
  message: "Failed to load the application.",
});

function reload() {
  window.location.reload();
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-canvas px-6">
    <div class="surface w-full max-w-sm p-8 text-center">
      <div
        class="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600"
      >
        <TriangleAlert :size="22" />
      </div>

      <h1 class="text-lg font-semibold tracking-tight text-ink-900">
        Failed to Load
      </h1>

      <p class="mt-2 mb-6 text-sm text-ink-500">{{ message }}</p>

      <button class="btn btn-brand w-full" @click="reload">Retry</button>
    </div>
  </div>
</template>
