<script setup lang="ts">
import { computed, type Component } from "vue";
import { Loader, ShieldCheck, ShieldX, CircleAlert } from "lucide-vue-next";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  biometric: SdkDeviceBiometricResult | null;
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
      <div v-if="isLoading" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Authenticating...</p>
      </div>
      <template v-else>
        <div v-if="error" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <div
          v-if="biometric"
          :class="[
            'flex items-center gap-3.5 rounded-lg border px-4 py-3.5',
            biometric.success
              ? 'border-brand-100 bg-brand-50'
              : 'border-red-100 bg-red-50',
          ]"
        >
          <span
            :class="[
              'flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white',
              biometric.success ? 'bg-brand-500' : 'bg-red-500',
            ]"
          >
            <ShieldCheck v-if="biometric.success" :size="19" />
            <ShieldX v-else :size="19" />
          </span>
          <div class="min-w-0">
            <p
              :class="[
                'text-sm font-semibold',
                biometric.success ? 'text-brand-800' : 'text-red-700',
              ]"
            >
              {{
                biometric.success
                  ? "Authentication successful"
                  : "Authentication failed"
              }}
            </p>
            <p v-if="biometric.error" class="mt-0.5 text-xs text-ink-500">
              {{ biometric.error }}
            </p>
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
        {{ actionLabel }}
      </button>
    </div>
  </section>
</template>
