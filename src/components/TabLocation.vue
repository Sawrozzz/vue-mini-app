<script setup lang="ts">
import { Compass, Globe, Cpu } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import LocationCard from "./cards/LocationCard.vue";

defineProps<{
  loadLocation: boolean;
  location: SdkDeviceLocationResult | null;
  sdkError: string;
  loadBrowserLocation: boolean;
  browserLocation: SdkDeviceLocationResult | null;
  browserError: string | null;
}>();

const emit = defineEmits<{
  (e: "viewSdkLocation"): void;
  (e: "viewBrowserLocation"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Compass"
        label="Location Services"
        title="Your Location"
        subtitle="View and manage your current location data"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <LocationCard
          title="With SDK"
          :icon="Cpu"
          accent="brand"
          :location="location"
          :is-loading="loadLocation"
          :error="sdkError"
          @view="emit('viewSdkLocation')"
        />

        <LocationCard
          title="Without SDK"
          :icon="Globe"
          accent="neutral"
          :location="browserLocation"
          :is-loading="loadBrowserLocation"
          :error="browserError || ''"
          @view="emit('viewBrowserLocation')"
        />
      </div>
    </div>
  </div>
</template>
