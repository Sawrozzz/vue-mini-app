<script setup lang="ts">
import { computed, type Component } from "vue";
import { Check, Loader, CircleAlert } from "lucide-vue-next";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  downloaded: boolean;
  isLoading: boolean;
  error: string | null;
  actionLabel: string;
  actionIcon: Component;
  fileName: string;
}>();

const emit = defineEmits<{ (e: "action"): void }>();

const styles = computed(() => accentStyles(props.accent));
</script>

<template>
  <section class="surface p-6">
    <span class="chip" :class="styles.chip">
      <component :is="icon" :size="12" />
      {{ title }}
    </span>

    <div class="mt-5">
      <div v-if="isLoading" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Downloading...</p>
      </div>
      <template v-else>
        <div v-if="error" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div v-if="downloaded" class="space-y-3">
          <div
            class="flex items-center gap-3 rounded-lg border border-brand-100 bg-brand-50 px-3.5 py-3"
          >
            <span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white"
            >
              <Check :size="16" />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-semibold text-brand-800">
                Download completed
              </p>
              <p class="truncate text-xs text-brand-700">{{ fileName }}</p>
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
        <component :is="actionIcon" :size="15" />
        {{ downloaded ? "Download Again" : actionLabel }}
      </button>
    </div>
  </section>
</template>
