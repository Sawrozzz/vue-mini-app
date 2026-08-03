<script setup lang="ts">
import { computed, type Component } from "vue";
import { Loader, CircleAlert } from "lucide-vue-next";
import ImagePreview from "./ImagePreview.vue";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  images: SdkFileModule[] | null;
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
      <div v-if="isLoading && !images" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Loading...</p>
      </div>
      <template v-else>
        <div v-if="error && !images" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div v-if="images && images.length > 0" class="space-y-3">
          <div class="grid grid-cols-2 gap-2">
            <ImagePreview v-for="(file, i) in images" :key="i" :file="file" />
          </div>
          <p class="text-xs text-ink-400">
            {{ images.length }} image{{ images.length !== 1 ? "s" : "" }}
            selected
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
