<script setup lang="ts">
import { computed } from "vue";
import Loader from "../Loader.vue";

const props = defineProps<{
  loadCamera: boolean;
  cameraResponse: SdkDeviceCameraResult | null;
  cameraError: string | null;
  cameraPermission: SdkDevicePermissionStatus | null;
}>();

const emit = defineEmits<{ (e: "openCamera"): void }>();

const imageSrc = computed(() => {
  const res = props.cameraResponse;
  if (!res) return undefined;
  if (
    res.url.startsWith("data:") ||
    res.url.startsWith("http://") ||
    res.url.startsWith("https://")
  ) {
    return res.url;
  }
  return `data:${res.mimeType};base64,${res.url}`;
});

const rawResponse = computed(() =>
  JSON.stringify(props.cameraResponse, null, 2),
);
</script>

<template>
  <button
    class="btn btn-neutral mt-4"
    :disabled="loadCamera"
    @click="emit('openCamera')"
  >
    Open Camera
  </button>

  <div v-if="loadCamera" class="mt-2">
    <Loader />
  </div>

  <div
    v-if="cameraError && !loadCamera && cameraPermission !== 'granted'"
    class="alert-error mt-2"
  >
    {{ cameraError }}
  </div>

  <div
    v-if="!loadCamera && cameraResponse"
    class="mt-4 rounded-xl border border-line bg-canvas p-4"
  >
    <img
      :src="imageSrc"
      :alt="cameraResponse.fileName"
      class="mx-auto max-h-80 max-w-full rounded-lg border border-line object-contain"
    />

    <div class="mt-4 flex flex-wrap gap-2">
      <div class="field">
        <span class="field-label">File</span>
        <span class="field-value block">{{ cameraResponse.fileName }}</span>
      </div>

      <div class="field">
        <span class="field-label">Type</span>
        <span class="field-value block">{{ cameraResponse.mimeType }}</span>
      </div>

      <div class="field">
        <span class="field-label">Size</span>
        <span class="field-value block">
          {{ (cameraResponse.byteSize! / 1024).toFixed(2) }} KB
        </span>
      </div>
    </div>

    <details class="mt-5">
      <summary class="cursor-pointer text-sm font-medium text-ink-700">
        View Raw Response
      </summary>

      <pre
        class="mt-3 max-h-64 overflow-auto rounded-lg border border-line bg-ink-900 p-4 text-xs text-ink-100"
        >{{ rawResponse }}</pre
      >
    </details>
  </div>
</template>
