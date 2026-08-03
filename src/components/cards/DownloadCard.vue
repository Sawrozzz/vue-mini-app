<script setup lang="ts">
import { computed, type Component } from "vue";
import { ExternalLink, Loader, CircleAlert } from "lucide-vue-next";
import type { SdkDeviceDownloadResult } from "../../types";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  download: SdkDeviceDownloadResult | null;
  isLoading: boolean;
  error: string | null;
  actionLabel: string;
  actionIcon: Component;
}>();

const emit = defineEmits<{ (e: "action"): void }>();

const styles = computed(() => accentStyles(props.accent));

const size = computed(() => {
  const bytes = props.download?.file.byteSize;
  return bytes ? (bytes / 1024).toFixed(1) + " KB" : "—";
});
</script>

<template>
  <section class="surface p-6">
    <span class="chip" :class="styles.chip">
      <component :is="icon" :size="12" />
      {{ title }}
    </span>

    <div class="mt-5">
      <div v-if="isLoading && !download" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Downloading...</p>
      </div>
      <template v-else>
        <div v-if="error && !download" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div v-if="download" class="space-y-3">
          <div class="grid grid-cols-3 gap-2">
            <div class="field">
              <p class="field-label">File</p>
              <p class="field-value truncate text-xs">
                {{ download.file.fileName || "—" }}
              </p>
            </div>
            <div class="field">
              <p class="field-label">Type</p>
              <p class="field-value truncate text-xs">
                {{ download.file.mimeType || "—" }}
              </p>
            </div>
            <div class="field">
              <p class="field-label">Size</p>
              <p class="field-value text-xs">{{ size }}</p>
            </div>
          </div>
          <a
            v-if="download.file.url"
            :href="download.file.url"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-medium text-brand-700 hover:underline"
          >
            <ExternalLink :size="13" />
            Open downloaded file
          </a>
        </div>
      </template>

      <button
        v-if="!isLoading"
        class="btn mt-4 w-full"
        :class="styles.button"
        @click="emit('action')"
      >
        <component :is="actionIcon" :size="15" />
        {{ download ? "Download Again" : actionLabel }}
      </button>
    </div>
  </section>
</template>
