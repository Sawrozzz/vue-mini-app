<script setup lang="ts">
import { MessageCircle, ArrowRight, Sparkles } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";

defineProps<{
  navLoading: boolean;
  navResult: string;
}>();

const emit = defineEmits<{ (e: "navigate"): void }>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Sparkles"
        label="Chat Feature"
        title="Chat Here"
        subtitle="Start a conversation with our AI assistant"
      />

      <section class="surface max-w-lg p-8">
        <div
          class="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-50 text-brand-600"
        >
          <MessageCircle :size="26" />
        </div>

        <h2 class="mt-5 text-base font-semibold text-ink-900">
          AI Chat Assistant
        </h2>
        <p class="mt-1.5 max-w-sm text-sm leading-relaxed text-ink-500">
          Tap the button below to start chatting with our intelligent AI
          assistant.
        </p>

        <button
          :disabled="navLoading"
          class="btn btn-brand group mt-6"
          @click="emit('navigate')"
        >
          <template v-if="navLoading">Processing...</template>
          <template v-else>
            Chat Now
            <ArrowRight
              :size="15"
              class="transition-transform group-hover:translate-x-0.5"
            />
          </template>
        </button>

        <p
          v-if="navResult"
          :class="[
            'mt-6 rounded-lg border px-3.5 py-3 font-mono text-xs',
            navResult.startsWith('Error')
              ? 'border-red-100 bg-red-50 text-red-700'
              : 'border-brand-100 bg-brand-50 text-brand-700',
          ]"
        >
          {{ navResult }}
        </p>
      </section>
    </div>
  </div>
</template>
