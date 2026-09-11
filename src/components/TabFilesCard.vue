<script setup lang="ts">
import { computed } from "vue";
import { Loader, X } from "lucide-vue-next";
import FilePreview from "./FilePreview.vue";

const props = defineProps<{
  title: string;
  color: "cyan" | "amber";
  files: SdkFileModule[] | null;
  isLoading: boolean;
  error: string | null;
  onAction: () => void;
  actionLabel: string;
}>();

const badge = computed(() =>
  props.color === "cyan"
    ? "bg-cyan-50 border-cyan-100 text-cyan-600"
    : "bg-amber-50 border-amber-100 text-amber-600",
);

const loaderColor = computed(() =>
  props.color === "cyan" ? "text-cyan-500" : "text-amber-500",
);

const btnGradient = computed(() =>
  props.color === "cyan"
    ? "from-cyan-600 to-teal-600 shadow-cyan-600/25 hover:shadow-cyan-600/40"
    : "from-amber-600 to-orange-600 shadow-amber-600/25 hover:shadow-amber-600/40",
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

    <div v-if="isLoading && !files" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Loading...</p>
    </div>
    <template v-else>
      <div
        v-if="error && !files"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <X :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="files && files.length > 0" class="space-y-4 mb-4">
        <div class="space-y-2">
          <FilePreview v-for="file in files" :key="file.url" :file="file" />
        </div>
        <p class="text-slate-400 text-xs text-center">
          {{ files.length }} file{{ files.length !== 1 ? "s" : "" }} selected
        </p>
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
