<script setup lang="ts">
import { Camera, Image } from "lucide-vue-next";
import TabCameraCard from "./TabCameraCard.vue";

defineProps<{
  loadCamera: boolean;
  cameraResponse: SdkDeviceCameraResult | null;
  cameraError: string | null;
  onOpenCamera: () => void;
  browserCamera: SdkDeviceCameraResult | null;
  browserCameraLoading: boolean;
  browserCameraError: string | null;
  onOpenBrowserCamera: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-50 border border-amber-100 rounded-full text-amber-600 text-xs font-medium mb-4"
        >
          <Camera :size="14" />
          Camera Feature
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Camera</h1>
        <p class="text-slate-400 text-sm mt-2">
          Capture photos and preview them instantly
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabCameraCard
          action-label="Open Camera"
          :camera="cameraResponse"
          color="amber"
          :error="cameraError"
          :is-loading="loadCamera"
          :on-action="onOpenCamera"
          title="WITH SDK"
        >
          <template #icon><Camera :size="14" /></template>
          <template #action-icon><Camera :size="16" /></template>
        </TabCameraCard>

        <TabCameraCard
          action-label="Capture Photo"
          :camera="browserCamera"
          color="pink"
          :error="browserCameraError"
          :is-loading="browserCameraLoading"
          :on-action="onOpenBrowserCamera"
          title="WITHOUT SDK"
        >
          <template #icon><Image :size="14" /></template>
          <template #action-icon><Camera :size="16" /></template>
        </TabCameraCard>
      </div>
    </div>
  </div>
</template>
