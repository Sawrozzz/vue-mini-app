<script setup lang="ts">
import { computed } from "vue";
import { FileText, HardDrive } from "lucide-vue-next";
import { formatBytes, getFileIcon } from "../../utils/format";

const props = defineProps<{ file: SdkFileModule }>();

const ext = computed(
  () =>
    props.file.extension ||
    props.file.fileName!.split(".").pop()?.toLowerCase() ||
    "?",
);
const size = computed(() => formatBytes(props.file.byteSize ?? 0));
const isImage = computed(() => props.file.mimeType?.startsWith("image/"));
const icon = computed(() => getFileIcon(ext.value));
</script>

<template>
  <div class="flex items-center gap-3 rounded-lg border border-line bg-white p-3">
    <div
      v-if="isImage && (file.previewUrl || file.url)"
      class="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-ink-100"
    >
      <img
        :src="file.previewUrl || file.url"
        :alt="file.fileName"
        class="h-full w-full object-cover"
      />
    </div>
    <div
      v-else
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-ink-100 text-ink-500"
    >
      <component :is="icon" :size="18" />
    </div>
    <div class="min-w-0 flex-1">
      <p
        class="truncate text-xs font-medium text-ink-800"
        :title="file.fileName"
      >
        {{ file.fileName }}
      </p>
      <div class="mt-0.5 flex items-center gap-2.5 text-[10px] text-ink-400">
        <span class="inline-flex items-center gap-1">
          <FileText :size="9" />
          {{ ext.toUpperCase() }}
        </span>
        <span class="inline-flex items-center gap-1">
          <HardDrive :size="9" />
          {{ size }}
        </span>
      </div>
    </div>
  </div>
</template>
