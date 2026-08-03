<script setup lang="ts">
import { Image, FolderOpen, Upload } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import ImageCard from "./cards/ImageCard.vue";

defineProps<{
  gallery: SdkFileModule[] | null;
  galleryLoading: boolean;
  galleryError: string | null;
  webImages: SdkFileModule[] | null;
  webImagesLoading: boolean;
  webImagesError: string | null;
}>();

const emit = defineEmits<{
  (e: "openGallery"): void;
  (e: "uploadWebImages"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Image"
        label="Gallery"
        title="Gallery"
        subtitle="Browse your captured images"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <ImageCard
          title="With SDK"
          :icon="FolderOpen"
          accent="brand"
          :images="gallery"
          :is-loading="galleryLoading"
          :error="galleryError"
          action-label="Open Gallery"
          :action-icon="FolderOpen"
          @action="emit('openGallery')"
        />

        <ImageCard
          title="Without SDK"
          :icon="Upload"
          accent="neutral"
          :images="webImages"
          :is-loading="webImagesLoading"
          :error="webImagesError"
          action-label="Upload Images"
          :action-icon="Upload"
          @action="emit('uploadWebImages')"
        />
      </div>
    </div>
  </div>
</template>
