<script setup lang="ts">
import { Folder, Upload } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import FileCard from "./cards/FileCard.vue";

defineProps<{
  documents: SdkFileModule[] | null;
  documentsLoading: boolean;
  documentsError: string | null;
  webDocuments: SdkFileModule[] | null;
  webDocumentsLoading: boolean;
  webDocumentsError: string | null;
}>();

const emit = defineEmits<{
  (e: "openFilePicker"): void;
  (e: "uploadWebFiles"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Folder"
        label="Files"
        title="Files"
        subtitle="Manage your documents and files"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FileCard
          title="With SDK"
          :icon="Folder"
          accent="brand"
          :files="documents"
          :is-loading="documentsLoading"
          :error="documentsError"
          action-label="Open File Picker"
          :action-icon="Folder"
          @action="emit('openFilePicker')"
        />

        <FileCard
          title="Without SDK"
          :icon="Upload"
          accent="neutral"
          :files="webDocuments"
          :is-loading="webDocumentsLoading"
          :error="webDocumentsError"
          action-label="Upload Files"
          :action-icon="Upload"
          @action="emit('uploadWebFiles')"
        />
      </div>
    </div>
  </div>
</template>
