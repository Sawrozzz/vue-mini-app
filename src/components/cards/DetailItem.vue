<script setup lang="ts">
import type { Component } from "vue";

defineProps<{
  icon: Component;
  label: string;
  value: string;
}>();
</script>

<template>
  <div class="py-2.5">
    <p class="field-label flex items-center gap-1.5">
      <component :is="icon" :size="11" />
      {{ label }}
    </p>
    <p class="field-value">{{ value }}</p>
  </div>
</template>
