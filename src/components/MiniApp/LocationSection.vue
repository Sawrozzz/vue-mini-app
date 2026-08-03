<script setup lang="ts">
import Loader from "../Loader.vue";

defineProps<{
  loadLocation: boolean;
  location: SdkDeviceLocationResult | null;
  error: string;
  locationPermission: SdkDevicePermissionStatus | null;
}>();

const emit = defineEmits<{ (e: "viewLocation"): void }>();
</script>

<template>
  <button
    class="btn btn-neutral mt-4"
    :disabled="loadLocation"
    @click="emit('viewLocation')"
  >
    Your location
  </button>

  <div v-if="loadLocation" class="mt-2">
    <Loader />
  </div>

  <div
    v-if="error && !loadLocation && locationPermission !== 'granted'"
    class="alert-error mt-2"
  >
    {{ error }}
  </div>

  <div v-if="!loadLocation && location" class="mt-2 text-sm text-ink-600">
    Lat: {{ location.latitude }}, Lng: {{ location.longitude }}, Accuracy:
    {{ location.accuracy }}, Time:
    {{ location?.timestamp ? String(location.timestamp) : "" }}
  </div>
</template>
