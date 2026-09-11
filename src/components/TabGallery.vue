<script setup lang="ts">
import { FolderOpen, Image, Upload } from "lucide-vue-next";
import TabGalleryCard from "./TabGalleryCard.vue";

defineProps<{
  gallery: SdkFileModule[] | null;
  galleryLoading: boolean;
  galleryError: string | null;
  onOpenGallery: () => void;
  webImages: SdkFileModule[] | null;
  webImagesLoading: boolean;
  webImagesError: string | null;
  onUploadWebImages: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-50 border border-violet-100 rounded-full text-violet-600 text-xs font-medium mb-4">
          <Image :size="14" />
          Gallery
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Gallery</h1>
        <p class="text-slate-400 text-sm mt-2">Browse your captured images</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabGalleryCard
          title="WITH SDK"
          color="violet"
          :images="gallery"
          :is-loading="galleryLoading"
          :error="galleryError"
          :on-action="onOpenGallery"
          action-label="Open Gallery"
        >
          <template #icon><FolderOpen :size="14" /></template>
          <template #action-icon><FolderOpen :size="16" /></template>
        </TabGalleryCard>

        <TabGalleryCard
          title="WITHOUT SDK"
          color="rose"
          :images="webImages"
          :is-loading="webImagesLoading"
          :error="webImagesError"
          :on-action="onUploadWebImages"
          action-label="Upload Images"
        >
          <template #icon><Upload :size="14" /></template>
          <template #action-icon><Upload :size="16" /></template>
        </TabGalleryCard>
      </div>
    </div>
  </div>
</template>
