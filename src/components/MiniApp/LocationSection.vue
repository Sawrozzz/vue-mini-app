<script setup lang="ts">
import Loader from "../Loader.vue";

defineProps<{
  loadLocation: boolean;
  location: SdkDeviceLocationResult | null;
  error: string;
  locationPermission: SdkDevicePermissionStatus | null;
  onViewLocation: () => void;
}>();
</script>

<template>
  <button
    class="rounded border py-2 px-4 disabled:cursor-not-allowed disabled:opacity-50 mt-4"
    :disabled="loadLocation"
    type="button"
    @click="onViewLocation"
  >
    Your location
  </button>

  <div v-if="!!loadLocation" class="mt-2">
    <Loader />
  </div>

  <div
    v-if="error && !loadLocation && locationPermission !== 'granted'"
    class="mt-2 text-sm text-rose-600"
  >
    {{ error }}
  </div>

  <div v-if="!loadLocation && location" class="mt-2 text-sm text-slate-600">
    Lat: {{ location.latitude }}, Lng: {{ location.longitude }}, Accuracy:
    {{ location.accuracy }}, Time:
    {{ location?.timestamp ? String(location.timestamp) : "" }}
  </div>
</template>
