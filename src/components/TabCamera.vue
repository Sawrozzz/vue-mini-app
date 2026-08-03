<script setup lang="ts">
import { Camera, Image } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import CameraCard from "./cards/CameraCard.vue";

defineProps<{
  loadCamera: boolean;
  cameraResponse: SdkDeviceCameraResult | null;
  cameraError: string | null;
  browserCamera: SdkDeviceCameraResult | null;
  browserCameraLoading: boolean;
  browserCameraError: string | null;
}>();

const emit = defineEmits<{
  (e: "openCamera"): void;
  (e: "openBrowserCamera"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Camera"
        label="Camera Feature"
        title="Camera"
        subtitle="Capture photos and preview them instantly"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <CameraCard
          title="With SDK"
          :icon="Camera"
          accent="brand"
          :camera="cameraResponse"
          :is-loading="loadCamera"
          :error="cameraError"
          action-label="Open Camera"
          @action="emit('openCamera')"
        />

        <CameraCard
          title="Without SDK"
          :icon="Image"
          accent="neutral"
          :camera="browserCamera"
          :is-loading="browserCameraLoading"
          :error="browserCameraError"
          action-label="Capture Photo"
          @action="emit('openBrowserCamera')"
        />
      </div>
    </div>
  </div>
</template>
