<script setup lang="ts">
import { computed, type Component } from "vue";
import { Loader, User, CircleAlert } from "lucide-vue-next";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  contact: SdkDeviceContactResult | null;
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
      <div v-if="isLoading && !contact" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Opening contact picker...</p>
      </div>
      <template v-else>
        <div v-if="error && !contact" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div
          v-if="contact"
          class="flex items-center gap-3.5 rounded-lg border border-line bg-canvas p-4"
        >
          <div
            :class="[
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
              styles.icon,
            ]"
          >
            <User :size="20" />
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-ink-900">
              {{ contact.contactName || "—" }}
            </p>
            <p class="mt-0.5 text-xs text-ink-500">{{ contact.number || "—" }}</p>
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
        {{ contact ? "Pick Another Contact" : actionLabel }}
      </button>
    </div>
  </section>
</template>
