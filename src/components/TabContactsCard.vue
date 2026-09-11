<script setup lang="ts">
import { computed } from "vue";
import { Loader, User, X } from "lucide-vue-next";

const props = defineProps<{
  title: string;
  color: "indigo" | "teal";
  contact: SdkDeviceContactResult | null;
  isLoading: boolean;
  error: string | null;
  onAction: () => void;
  actionLabel?: string;
}>();

const badge = computed(() =>
  props.color === "indigo"
    ? "bg-indigo-50 border-indigo-100 text-indigo-600"
    : "bg-teal-50 border-teal-100 text-teal-600",
);

const loaderColor = computed(() =>
  props.color === "indigo" ? "text-indigo-500" : "text-teal-500",
);

const btnGradient = computed(() =>
  props.color === "indigo"
    ? "from-indigo-600 to-blue-600 shadow-indigo-600/25 hover:shadow-indigo-600/40"
    : "from-teal-600 to-cyan-600 shadow-teal-600/25 hover:shadow-teal-600/40",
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

    <div v-if="isLoading && !contact" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Opening contact picker...</p>
    </div>
    <template v-else>
      <div
        v-if="error && !contact"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <X :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="contact" class="space-y-4 mb-4">
        <div
          class="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center gap-4"
        >
          <div
            :class="`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
              color === 'indigo'
                ? 'bg-indigo-100 text-indigo-600'
                : 'bg-teal-100 text-teal-600'
            }`"
          >
            <User :size="22" />
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-slate-800 truncate">
              {{ contact.contactName || "—" }}
            </p>
            <p class="text-xs text-slate-500 mt-0.5">{{ contact.number || "—" }}</p>
          </div>
        </div>
      </div>
    </template>

    <button
      v-if="!isLoading"
      :class="`w-full group bg-linear-to-r ${btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2`"
      type="button"
      @click="onAction"
    >
      <slot name="action-icon" />{{ contact ? "Pick Another Contact" : actionLabel }}
    </button>
  </div>
</template>
