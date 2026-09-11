<script setup lang="ts">
import { Compass, Cpu, Globe } from "lucide-vue-next";
import TabLocationCard from "./TabLocationCard.vue";

defineProps<{
  loadLocation: boolean;
  location: SdkDeviceLocationResult | null;
  sdkError: string;
  loadBrowserLocation: boolean;
  browserLocation: SdkDeviceLocationResult | null;
  browserError: string | null;
  onViewSdkLocation: () => void;
  onViewBrowserLocation: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14 flex items-center justify-center">
    <div class="max-w-4xl w-full">
      <div class="text-center mb-10">
        <div
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-600 text-xs font-medium mb-4"
        >
          <Compass :size="14" />
          Location Services
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Your Location</h1>
        <p class="text-slate-400 text-sm mt-2">
          View and manage your current location data
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabLocationCard
          color="emerald"
          :error="sdkError"
          :is-loading="loadLocation"
          :location="location"
          :on-view="onViewSdkLocation"
          title="WITH SDK"
        >
          <template #icon><Cpu :size="14" /></template>
        </TabLocationCard>

        <TabLocationCard
          color="indigo"
          :error="browserError || ''"
          :is-loading="loadBrowserLocation"
          :location="browserLocation"
          :on-view="onViewBrowserLocation"
          title="WITHOUT SDK"
        >
          <template #icon><Globe :size="14" /></template>
        </TabLocationCard>
      </div>
    </div>
  </div>
</template>
