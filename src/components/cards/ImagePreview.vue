<script setup lang="ts">
import { computed } from "vue";
import { FileImage, HardDrive } from "lucide-vue-next";
import { formatBytes } from "../../utils/format";

const props = defineProps<{ file: SdkFileModule }>();

const previewUrl = computed(() => props.file.previewUrl || props.file.url);
const ext = computed(
  () =>
    props.file.extension ||
    props.file.fileName!.split(".").pop()?.toLowerCase() ||
    "?",
);
const size = computed(() => formatBytes(props.file.byteSize ?? 0));
</script>

<template>
  <div class="overflow-hidden rounded-lg border border-line bg-white">
    <div class="flex aspect-square items-center justify-center overflow-hidden bg-ink-100">
      <img
        :src="previewUrl"
        :alt="file.fileName"
        class="h-full w-full object-cover"
      />
    </div>
    <div class="space-y-1.5 p-3">
      <p
        class="truncate text-[11px] font-medium leading-tight text-ink-800"
        :title="file.fileName"
      >
        {{ file.fileName }}
      </p>
      <div class="flex items-center gap-2.5 text-[10px] text-ink-400">
        <span class="inline-flex items-center gap-1">
          <FileImage :size="10" />
          {{ ext.toUpperCase() }}
        </span>
        <span class="inline-flex items-center gap-1">
          <HardDrive :size="10" />
          {{ size }}
        </span>
      </div>
    </div>
  </div>
</template>
