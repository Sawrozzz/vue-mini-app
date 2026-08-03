<script setup lang="ts">
defineProps<{ location: SdkDeviceLocationResult }>();

function formatTimestamp(timestamp: Date | string) {
  return new Date(timestamp).toLocaleString();
}
</script>

<template>
  <div class="grid grid-cols-2 gap-2">
    <div class="field">
      <p class="field-label">Latitude</p>
      <p class="field-value font-mono">{{ location.latitude }}</p>
    </div>
    <div class="field">
      <p class="field-label">Longitude</p>
      <p class="field-value font-mono">{{ location.longitude }}</p>
    </div>
    <div v-if="location.accuracy !== undefined" class="field">
      <p class="field-label">Accuracy</p>
      <p class="field-value font-mono">{{ location.accuracy }}m</p>
    </div>
    <div v-if="location.timestamp" class="field">
      <p class="field-label">Timestamp</p>
      <p class="field-value truncate font-mono">
        {{ formatTimestamp(location.timestamp) }}
      </p>
    </div>
  </div>
</template>
