<script setup lang="ts">
import { Download, FileText, Image, Save } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import DownloadCard from "./cards/DownloadCard.vue";
import BrowserDownloadCard from "./cards/BrowserDownloadCard.vue";
import type { SdkDeviceDownloadResult } from "../types";

defineProps<{
  imageDownload: SdkDeviceDownloadResult | null;
  imageLoading: boolean;
  imageError: string | null;
  imageDownloadWeb: boolean;
  imageLoadingWeb: boolean;
  imageErrorWeb: string | null;
  fileDownload: SdkDeviceDownloadResult | null;
  fileLoading: boolean;
  fileError: string | null;
  fileDownloadWeb: boolean;
  fileLoadingWeb: boolean;
  fileErrorWeb: string | null;
}>();

const emit = defineEmits<{
  (e: "downloadImage"): void;
  (e: "downloadImageWeb"): void;
  (e: "downloadFile"): void;
  (e: "downloadFileWeb"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Download"
        label="Download Feature"
        title="Download"
        subtitle="Download files and preview them instantly"
      />

      <div class="space-y-8">
        <div>
          <div class="mb-3 flex items-center gap-2">
            <Image :size="15" class="text-ink-400" />
            <h2 class="section-label">Image Download</h2>
          </div>
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <DownloadCard
              title="With SDK"
              :icon="Download"
              accent="brand"
              :download="imageDownload"
              :is-loading="imageLoading"
              :error="imageError"
              action-label="Download Image"
              :action-icon="Download"
              @action="emit('downloadImage')"
            />
            <BrowserDownloadCard
              title="Without SDK"
              :icon="Save"
              accent="neutral"
              :downloaded="imageDownloadWeb"
              :is-loading="imageLoadingWeb"
              :error="imageErrorWeb"
              action-label="Download Image"
              :action-icon="Save"
              file-name="sample-image.jpg"
              @action="emit('downloadImageWeb')"
            />
          </div>
        </div>

        <div>
          <div class="mb-3 flex items-center gap-2">
            <FileText :size="15" class="text-ink-400" />
            <h2 class="section-label">File Download</h2>
          </div>
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <DownloadCard
              title="With SDK"
              :icon="Download"
              accent="brand"
              :download="fileDownload"
              :is-loading="fileLoading"
              :error="fileError"
              action-label="Download File"
              :action-icon="Download"
              @action="emit('downloadFile')"
            />
            <BrowserDownloadCard
              title="Without SDK"
              :icon="Save"
              accent="neutral"
              :downloaded="fileDownloadWeb"
              :is-loading="fileLoadingWeb"
              :error="fileErrorWeb"
              action-label="Download File"
              :action-icon="Save"
              file-name="sample.pdf"
              @action="emit('downloadFileWeb')"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
