<script setup lang="ts">
import type { Component } from "vue";
import { computed } from "vue";
import {
  FileArchive,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  Film,
  HardDrive,
} from "lucide-vue-next";

const props = defineProps<{
  file: SdkFileModule;
}>();

const ext = computed(
  () =>
    props.file.extension ||
    props.file.fileName?.split(".").pop()?.toLowerCase() ||
    "?",
);
const size = computed(() => formatBytes(props.file.byteSize ?? 0));
const isImage = computed(() => props.file.mimeType?.startsWith("image/"));
const Icon = computed(() => getFileIcon(ext.value));

function getFileIcon(ext: string): Component {
  const imageExts = ["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "ico"];
  const videoExts = ["mp4", "webm", "avi", "mov", "mkv", "flv"];
  const archiveExts = ["zip", "rar", "7z", "tar", "gz", "bz2"];
  const codeExts = [
    "js",
    "ts",
    "jsx",
    "tsx",
    "json",
    "html",
    "css",
    "py",
    "java",
    "cpp",
    "c",
    "go",
    "rs",
  ];

  if (imageExts.includes(ext)) return FileImage;
  if (videoExts.includes(ext)) return Film;
  if (archiveExts.includes(ext)) return FileArchive;
  if (codeExts.includes(ext)) return FileCode;
  if (
    ext === "pdf" ||
    ext === "doc" ||
    ext === "docx" ||
    ext === "xls" ||
    ext === "xlsx"
  )
    return FileSpreadsheet;
  return FileText;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
</script>

<template>
  <div class="bg-slate-50 rounded-xl border border-slate-100 p-3 flex items-center gap-3">
    <div
      v-if="isImage && (file.previewUrl || file.url)"
      class="w-12 h-12 rounded-lg bg-slate-200 overflow-hidden shrink-0"
    >
      <img
        :alt="file.fileName"
        class="w-full h-full object-cover"
        :src="file.previewUrl || file.url"
      />
    </div>
    <div
      v-else
      class="w-12 h-12 rounded-lg bg-slate-200 flex items-center justify-center shrink-0"
    >
      <component :is="Icon" class="text-slate-500" :size="22" />
    </div>
    <div class="min-w-0 flex-1">
      <p class="text-xs font-medium text-slate-700 truncate" :title="file.fileName">
        {{ file.fileName }}
      </p>
      <div class="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
        <span class="inline-flex items-center gap-0.5">
          <FileText :size="9" />
          {{ ext.toUpperCase() }}
        </span>
        <span class="inline-flex items-center gap-0.5">
          <HardDrive :size="9" />
          {{ size }}
        </span>
      </div>
    </div>
  </div>
</template>
