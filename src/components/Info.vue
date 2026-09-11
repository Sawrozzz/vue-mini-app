<script setup lang="ts">
defineProps<{
  label: string;
  value: unknown;
}>();
</script>

<template>
  <div class="py-2.5">
    <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
      {{ label }}
    </p>
    <p class="font-medium text-slate-800 mt-0.5 text-sm">{{ value }}</p>
  </div>
</template>
