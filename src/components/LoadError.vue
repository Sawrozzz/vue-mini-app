<script setup lang="ts">
import { ref } from "vue";
import type { ErrorDetails } from "../utils/errorDetails";

const props = withDefaults(
  defineProps<{
    message?: string;
    details?: ErrorDetails;
  }>(),
  {
    message: "Failed to load the application.",
    details: undefined,
  },
);

const showDetails = ref(false);

function handleShowDetails() {
  showDetails.value = !showDetails.value;
}

function reloadWindow() {
  window.location.reload();
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-8">
    <div
      class="max-w-lg rounded-xl border border-gray-200 bg-white p-8 text-center shadow-lg"
    >
      <div class="mb-4 text-5xl">⚠️</div>

      <h1 class="mb-2 text-2xl font-semibold text-gray-900">Failed to Load</h1>

      <p class="mb-6 text-sm text-gray-600">
        {{ props.details?.message ?? props.message }}
      </p>

      <div v-if="props.details" class="mb-6 text-left">
        <button
          class="mb-3 text-xs font-medium text-indigo-600 hover:text-indigo-700"
          type="button"
          @click="handleShowDetails"
        >
          {{ showDetails ? "Hide details" : "Show details" }} ▾
        </button>

        <div
          v-if="showDetails"
          class="rounded-lg border border-gray-200 bg-gray-50 p-4 text-left text-xs text-gray-700"
        >
          <dl class="mb-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
            <template v-if="props.details.functionName">
              <dt class="font-medium text-gray-500">Function</dt>
              <dd class="break-all font-mono">
                {{ props.details.functionName }}
              </dd>
            </template>
            <template v-if="props.details.file">
              <dt class="font-medium text-gray-500">File</dt>
              <dd class="break-all font-mono">{{ props.details.file }}</dd>
            </template>
            <template v-if="props.details.line != null">
              <dt class="font-medium text-gray-500">Location</dt>
              <dd class="font-mono">
                line {{ props.details.line
                }}{{
                  props.details.column != null
                    ? `:${props.details.column}`
                    : ""
                }}
              </dd>
            </template>
          </dl>

          <pre
            v-if="props.details.stack"
            class="max-h-48 overflow-auto whitespace-pre-wrap rounded bg-white p-3 font-mono text-[10px] leading-relaxed text-gray-600"
            >{{ props.details.stack }}</pre
          >
        </div>
      </div>

      <button
        class="rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700"
        type="button"
        @click="reloadWindow"
      >
        Retry
      </button>
    </div>
  </div>
</template>
