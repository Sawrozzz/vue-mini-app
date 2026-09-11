<script setup lang="ts">
import { Download, FileText, Image, Save } from "lucide-vue-next";
import type { SdkDeviceDownloadResult } from "../types";
import BrowserDownloadCard from "./BrowserDownloadCard.vue";
import TabDownloadCard from "./TabDownloadCard.vue";

defineProps<{
  imageDownload: SdkDeviceDownloadResult | null;
  imageLoading: boolean;
  imageError: string | null;
  onDownloadImage: () => void;
  imageDownloadWeb: boolean;
  imageLoadingWeb: boolean;
  imageErrorWeb: string | null;
  onDownloadImageWeb: () => void;
  fileDownload: SdkDeviceDownloadResult | null;
  fileLoading: boolean;
  fileError: string | null;
  onDownloadFile: () => void;
  fileDownloadWeb: boolean;
  fileLoadingWeb: boolean;
  fileErrorWeb: string | null;
  onDownloadFileWeb: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-medium mb-4">
          <Download :size="14" />
          Download Feature
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Download</h1>
        <p class="text-slate-400 text-sm mt-2">
          Download files and preview them instantly
        </p>
      </div>

      <div class="space-y-8">
        <div>
          <div class="flex items-center gap-2 mb-4">
            <Image class="text-slate-600" :size="16" />
            <h2 class="text-lg font-semibold text-slate-800">Image Download</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TabDownloadCard
              title="WITH SDK"
              color="blue"
              :download="imageDownload"
              :is-loading="imageLoading"
              :error="imageError"
              :on-action="onDownloadImage"
              action-label="Download Image"
            >
              <template #icon><Download :size="14" /></template>
              <template #action-icon><Download :size="16" /></template>
            </TabDownloadCard>
            <BrowserDownloadCard
              title="WITHOUT SDK"
              color="green"
              :downloaded="imageDownloadWeb"
              :is-loading="imageLoadingWeb"
              :error="imageErrorWeb"
              :on-action="onDownloadImageWeb"
              action-label="Download Image"
              file-name="sample-image.jpg"
            >
              <template #icon><Save :size="14" /></template>
              <template #action-icon><Save :size="16" /></template>
            </BrowserDownloadCard>
          </div>
        </div>

        <div>
          <div class="flex items-center gap-2 mb-4">
            <FileText class="text-slate-600" :size="16" />
            <h2 class="text-lg font-semibold text-slate-800">File Download</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TabDownloadCard
              title="WITH SDK"
              color="blue"
              :download="fileDownload"
              :is-loading="fileLoading"
              :error="fileError"
              :on-action="onDownloadFile"
              action-label="Download File"
            >
              <template #icon><Download :size="14" /></template>
              <template #action-icon><Download :size="16" /></template>
            </TabDownloadCard>
            <BrowserDownloadCard
              title="WITHOUT SDK"
              color="green"
              :downloaded="fileDownloadWeb"
              :is-loading="fileLoadingWeb"
              :error="fileErrorWeb"
              :on-action="onDownloadFileWeb"
              action-label="Download File"
              file-name="sample.pdf"
            >
              <template #icon><Save :size="14" /></template>
              <template #action-icon><Save :size="16" /></template>
            </BrowserDownloadCard>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
