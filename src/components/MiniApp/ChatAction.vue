<script setup lang="ts">
import { MessageCircle } from "lucide-vue-next";

defineProps<{
  navLoading: boolean;
  navResult: string;
}>();

const emit = defineEmits<{ (e: "navigate"): void }>();
</script>

<template>
  <div class="surface space-y-4 p-5">
    <button
      :disabled="navLoading"
      class="btn btn-brand w-full"
      @click="emit('navigate')"
    >
      <template v-if="navLoading">Processing...</template>
      <template v-else>
        <MessageCircle :size="15" />
        Chat With AI
      </template>
    </button>

    <pre
      v-if="navResult"
      :class="[
        'max-h-40 overflow-auto rounded-lg border px-3.5 py-3 text-left font-mono text-[11px]',
        navResult.startsWith('Error')
          ? 'border-red-100 bg-red-50 text-red-700'
          : 'border-brand-100 bg-brand-50 text-brand-700',
      ]"
      >{{ navResult }}</pre
    >
  </div>
</template>
