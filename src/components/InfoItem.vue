<script setup lang="ts">
defineProps<{ label: string; value?: string | number | boolean }>();
</script>

<template>
  <div class="py-2.5">
    <p class="field-label">{{ label }}</p>
    <p class="field-value">
      <slot>{{ value }}</slot>
    </p>
  </div>
</template>
