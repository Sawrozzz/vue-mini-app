<script setup lang="ts">
import { computed, type Component } from "vue";
import { Camera, Loader, CircleAlert } from "lucide-vue-next";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  camera: SdkDeviceCameraResult | null;
  isLoading: boolean;
  error: string | null;
  actionLabel: string;
}>();

const emit = defineEmits<{ (e: "action"): void }>();

const styles = computed(() => accentStyles(props.accent));

const imageSrc = computed(() => {
  const url = props.camera?.url;
  if (!url) return null;
  if (
    url.startsWith("data:") ||
    url.startsWith("blob:") ||
    url.startsWith("http://") ||
    url.startsWith("https://")
  ) {
    return url;
  }
  return `data:${props.camera?.mimeType};base64,${url}`;
});
</script>

<template>
  <section class="surface p-6">
    <span class="chip" :class="styles.chip">
      <component :is="icon" :size="12" />
      {{ title }}
    </span>

    <div class="mt-5">
      <div v-if="isLoading && !camera" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Opening camera...</p>
      </div>
      <template v-else>
        <div v-if="error && !camera" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div v-if="camera && imageSrc" class="space-y-3">
          <div class="overflow-hidden rounded-lg border border-line bg-canvas">
            <img
              :src="imageSrc"
              :alt="camera.fileName || 'Camera preview'"
              class="mx-auto max-h-56 w-full object-contain"
            />
          </div>
          <div class="grid grid-cols-3 gap-2">
            <div class="field">
              <p class="field-label">File</p>
              <p class="field-value truncate text-xs">
                {{ camera.fileName || "—" }}
              </p>
            </div>
            <div class="field">
              <p class="field-label">Type</p>
              <p class="field-value truncate text-xs">
                {{ camera.mimeType || "—" }}
              </p>
            </div>
            <div class="field">
              <p class="field-label">Size</p>
              <p class="field-value text-xs">
                {{ (camera.byteSize! / 1024).toFixed(1) }} KB
              </p>
            </div>
          </div>
        </div>
      </template>

      <button
        v-if="!isLoading"
        class="btn mt-4 w-full"
        :class="styles.button"
        @click="emit('action')"
      >
        <Camera :size="15" />
        {{ camera ? "Capture Again" : actionLabel }}
      </button>
    </div>
  </section>
</template>
