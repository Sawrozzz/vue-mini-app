<script setup lang="ts">
import { computed, type Component } from "vue";
import { Loader, CircleAlert } from "lucide-vue-next";
import FilePreview from "./FilePreview.vue";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  files: SdkFileModule[] | null;
  isLoading: boolean;
  error: string | null;
  actionLabel: string;
  actionIcon: Component;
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
      <div v-if="isLoading && !files" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Loading...</p>
      </div>
      <template v-else>
        <div v-if="error && !files" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div v-if="files && files.length > 0" class="space-y-3">
          <div class="space-y-2">
            <FilePreview v-for="(file, i) in files" :key="i" :file="file" />
          </div>
          <p class="text-xs text-ink-400">
            {{ files.length }} file{{ files.length !== 1 ? "s" : "" }} selected
          </p>
        </div>
      </template>

      <button
        v-if="!isLoading"
        class="btn mt-4 w-full"
        :class="styles.button"
        @click="emit('action')"
      >
        <component :is="actionIcon" :size="15" />
        {{ actionLabel }}
      </button>
    </div>
  </section>
</template>
