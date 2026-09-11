<script setup lang="ts">
import { Folder, Upload } from "lucide-vue-next";
import TabFilesCard from "./TabFilesCard.vue";

defineProps<{
  documents: SdkFileModule[] | null;
  documentsLoading: boolean;
  documentsError: string | null;
  onOpenFilePicker: () => void;
  webDocuments: SdkFileModule[] | null;
  webDocumentsLoading: boolean;
  webDocumentsError: string | null;
  onUploadWebFiles: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-50 border border-cyan-100 rounded-full text-cyan-600 text-xs font-medium mb-4">
          <Folder :size="14" />
          Files
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Files</h1>
        <p class="text-slate-400 text-sm mt-2">Manage your documents and files</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabFilesCard
          title="WITH SDK"
          color="cyan"
          :files="documents"
          :is-loading="documentsLoading"
          :error="documentsError"
          :on-action="onOpenFilePicker"
          action-label="Open File Picker"
        >
          <template #icon><Folder :size="14" /></template>
          <template #action-icon><Folder :size="16" /></template>
        </TabFilesCard>

        <TabFilesCard
          title="WITHOUT SDK"
          color="amber"
          :files="webDocuments"
          :is-loading="webDocumentsLoading"
          :error="webDocumentsError"
          :on-action="onUploadWebFiles"
          action-label="Upload Files"
        >
          <template #icon><Upload :size="14" /></template>
          <template #action-icon><Upload :size="16" /></template>
        </TabFilesCard>
      </div>
    </div>
  </div>
</template>
