<script setup lang="ts">
import type { Component } from "vue";

defineProps<{
  icon: Component;
  label: string;
  title: string;
  subtitle: string;
}>();
</script>

<template>
  <header class="mb-8 border-b border-line pb-6">
    <span class="chip border-brand-100 bg-brand-50 text-brand-700">
      <component :is="icon" :size="12" />
      {{ label }}
    </span>
    <h1 class="page-title mt-3">{{ title }}</h1>
    <p class="page-sub">{{ subtitle }}</p>
  </header>
</template>
