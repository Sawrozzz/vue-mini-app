<script setup lang="ts">
import { computed } from "vue";
import Loader from "../Loader.vue";

const props = defineProps<{
  loadCamera: boolean;
  cameraResponse: SdkDeviceCameraResult | null;
  cameraError: string | null;
  cameraPermission: SdkDevicePermissionStatus | null;
  onOpenCamera: () => void;
}>();

const imageSrc = computed(() =>
  props.cameraResponse?.url.startsWith("data:")
    ? props.cameraResponse.url
    : props.cameraResponse?.url.startsWith("http://") ||
        props.cameraResponse?.url.startsWith("https://")
      ? props.cameraResponse.url
      : `data:${props.cameraResponse?.mimeType};base64,${props.cameraResponse?.url}`,
);
</script>

<template>
  <button
    class="rounded border py-2 px-4 cursor-pointer disabled:opacity-50 mt-4"
    :disabled="loadCamera"
    type="button"
    @click="onOpenCamera"
  >
    Open Camera
  </button>

  <div v-if="loadCamera" class="mt-2">
    <Loader />
  </div>

  <div
    v-if="cameraError && !loadCamera && cameraPermission !== 'granted'"
    class="mt-2 text-sm text-rose-600"
  >
    {{ cameraError }}
  </div>

  <div v-if="!loadCamera && cameraResponse" class="mt-4 rounded-lg border bg-slate-50 p-4">
    <img
      :alt="cameraResponse.fileName"
      class="mx-auto max-h-80 max-w-full rounded border object-contain"
      :src="imageSrc"
    />

    <div class="mt-4 flex flex-wrap gap-3 text-sm">
      <div class="rounded bg-white border px-3 py-2">
        <span class="font-medium">File:</span> {{ cameraResponse.fileName }}
      </div>

      <div class="rounded bg-white border px-3 py-2">
        <span class="font-medium">Type:</span> {{ cameraResponse.mimeType }}
      </div>

      <div class="rounded bg-white border px-3 py-2">
        <span class="font-medium">Size:</span>
        {{ ((cameraResponse.byteSize ?? 0) / 1024).toFixed(2) }} KB
      </div>
    </div>

    <details class="mt-5">
      <summary class="cursor-pointer font-medium text-slate-700">
        View Raw Response
      </summary>

      <pre
        class="mt-3 max-h-64 overflow-auto rounded-lg border bg-slate-900 p-4 text-xs text-slate-100"
      >
{{ JSON.stringify(cameraResponse, null, 2) }}</pre
      >
    </details>
  </div>
</template>
