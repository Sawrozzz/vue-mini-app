<script setup lang="ts">
import { computed } from "vue";
import { ExternalLink, Loader, X } from "lucide-vue-next";
import type { SdkDeviceDownloadResult } from "../types";

const props = defineProps<{
  title: string;
  color: "blue" | "green";
  download: SdkDeviceDownloadResult | null;
  isLoading: boolean;
  error: string | null;
  onAction: () => void;
  actionLabel: string;
}>();

const badge = computed(() =>
  props.color === "blue"
    ? "bg-blue-50 border-blue-100 text-blue-600"
    : "bg-green-50 border-green-100 text-green-600",
);

const loaderColor = computed(() =>
  props.color === "blue" ? "text-blue-500" : "text-green-500",
);

const btnGradient = computed(() =>
  props.color === "blue"
    ? "from-blue-600 to-indigo-600 shadow-blue-600/25 hover:shadow-blue-600/40"
    : "from-green-600 to-emerald-600 shadow-green-600/25 hover:shadow-green-600/40",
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

    <div v-if="isLoading && !download" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Downloading...</p>
    </div>
    <template v-else>
      <div
        v-if="error && !download"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <X :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="!!download" class="space-y-4 mb-4">
        <div class="grid grid-cols-3 gap-2">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              File
            </p>
            <p class="text-slate-700 font-semibold text-xs truncate">
              {{ download.file.fileName || "—" }}
            </p>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              Type
            </p>
            <p class="text-slate-700 font-semibold text-xs truncate">
              {{ download.file.mimeType || "—" }}
            </p>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              Size
            </p>
            <p class="text-slate-700 font-semibold text-xs">
              {{
                download.file.byteSize
                  ? `${(download.file.byteSize / 1024).toFixed(1)} KB`
                  : "—"
              }}
            </p>
          </div>
        </div>
        <div v-if="!!download.file.url" class="flex justify-center">
          <a
            class="inline-flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 hover:underline"
            :href="download.file.url"
            rel="noopener noreferrer"
            target="_blank"
          >
            <ExternalLink :size="14" />
            Open downloaded file
          </a>
        </div>
      </div>
    </template>

    <button
      v-if="!isLoading"
      :class="`w-full group bg-linear-to-r ${btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2`"
      type="button"
      @click="onAction"
    >
      <slot name="action-icon" />{{ download ? "Download Again" : actionLabel }}
    </button>
  </div>
</template>
