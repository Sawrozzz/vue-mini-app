<script setup lang="ts">
import { computed } from "vue";
import { Loader, ShieldCheck, ShieldX, X } from "lucide-vue-next";

const props = defineProps<{
  title: string;
  color: "emerald" | "sky";
  biometric: SdkDeviceBiometricResult | null;
  isLoading: boolean;
  error: string | null;
  onAction: () => void;
  actionLabel: string;
}>();

const badge = computed(() =>
  props.color === "emerald"
    ? "bg-emerald-50 border-emerald-100 text-emerald-600"
    : "bg-sky-50 border-sky-100 text-sky-600",
);

const loaderColor = computed(() =>
  props.color === "emerald" ? "text-emerald-500" : "text-sky-500",
);

const btnGradient = computed(() =>
  props.color === "emerald"
    ? "from-emerald-600 to-teal-600 shadow-emerald-600/25 hover:shadow-emerald-600/40"
    : "from-sky-600 to-blue-600 shadow-sky-600/25 hover:shadow-sky-600/40",
);
</script>

<template>
  <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
    <div class="flex items-center gap-2 mb-6">
      <div
        :class="`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${badge}`"
      >
        <slot name="icon" />{{ title }}
      </div>
    </div>

    <div v-if="isLoading" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Authenticating...</p>
    </div>
    <template v-else>
      <div
        v-if="!!error"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <X :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="!!biometric" class="space-y-4 mb-4">
        <div
          :class="`rounded-2xl border p-6 flex flex-col items-center gap-3 ${
            biometric.success
              ? 'bg-emerald-50 border-emerald-100'
              : 'bg-rose-50 border-rose-100'
          }`"
        >
          <div
            :class="`w-16 h-16 rounded-full flex items-center justify-center ${
              biometric.success
                ? 'bg-emerald-100 text-emerald-600'
                : 'bg-rose-100 text-rose-600'
            }`"
          >
            <ShieldCheck v-if="biometric.success" :size="32" />
            <ShieldX v-else :size="32" />
          </div>
          <p
            :class="`text-sm font-semibold ${
              biometric.success ? 'text-emerald-700' : 'text-rose-700'
            }`"
          >
            {{
              biometric.success
                ? "Authentication successful"
                : "Authentication failed"
            }}
          </p>
          <p
            v-if="!!biometric.error"
            class="text-xs text-slate-500 text-center"
          >
            {{ biometric.error }}
          </p>
        </div>
      </div>
    </template>

    <button
      v-if="!isLoading"
      :class="`w-full group bg-linear-to-r ${btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2`"
      type="button"
      @click="onAction"
    >
      <slot name="action-icon" />{{ actionLabel }}
    </button>
  </div>
</template>
