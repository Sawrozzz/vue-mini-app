<script setup lang="ts">
import { computed } from "vue";
import { FileImage, HardDrive } from "lucide-vue-next";

const props = defineProps<{
  file: SdkFileModule;
}>();

const previewUrl = computed(() => props.file.previewUrl || props.file.url);
const ext = computed(
  () =>
    props.file.extension ||
    props.file.fileName?.split(".").pop()?.toLowerCase() ||
    "?",
);
const size = computed(() => formatBytes(props.file.byteSize ?? 0));

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
</script>

<template>
  <div class="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden">
    <div
      class="aspect-square bg-slate-200 flex items-center justify-center overflow-hidden"
    >
      <img :alt="file.fileName" class="w-full h-full object-cover" :src="previewUrl" />
    </div>
    <div class="p-3 space-y-1.5">
      <p
        class="text-[10px] font-medium text-slate-700 truncate leading-tight"
        :title="file.fileName"
      >
        {{ file.fileName }}
      </p>
      <div class="flex items-center gap-2 text-[10px] text-slate-400">
        <span class="inline-flex items-center gap-0.5">
          <FileImage :size="10" />
          {{ ext.toUpperCase() }}
        </span>
        <span class="inline-flex items-center gap-0.5">
          <HardDrive :size="10" />
          {{ size }}
        </span>
      </div>
      <p v-if="!!file.mimeType" class="text-[9px] text-slate-300 truncate">
        {{ file.mimeType }}
      </p>
    </div>
  </div>
</template>
