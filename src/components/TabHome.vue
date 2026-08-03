<script setup lang="ts">
import {
  FileText,
  MessageCircle,
  MapPin,
  Camera,
  ArrowRight,
  Leaf,
} from "lucide-vue-next";
import type { Component } from "vue";
import type { TabId } from "../types";
import { useT } from "../composables/useT";

const emit = defineEmits<{ (e: "navigate", tab: TabId): void }>();

const { t } = useT();

const features: { icon: Component; key: string; tab: TabId }[] = [
  { icon: FileText, key: "testApi", tab: "test-api" },
  { icon: MessageCircle, key: "chat", tab: "chat" },
  { icon: MapPin, key: "location", tab: "location" },
  { icon: Camera, key: "camera", tab: "camera" },
];
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <section
        class="surface mb-10 overflow-hidden border-brand-100 bg-brand-50/40"
      >
        <div class="flex flex-col gap-8 p-8 md:flex-row md:items-center md:p-10">
          <div class="flex-1">
            <span
              class="chip border-brand-200 bg-white text-brand-700"
            >
              <Leaf :size="12" />
              {{ t("home.badge") }}
            </span>
            <h1
              class="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink-900 md:text-4xl"
            >
              {{ t("home.heroTitle") }}
            </h1>
            <p class="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-500">
              {{ t("home.heroSubtitle") }}
            </p>
            <button
              class="btn btn-brand group mt-7"
              @click="emit('navigate', 'test-api')"
            >
              {{ t("home.getStarted") }}
              <ArrowRight
                :size="15"
                class="transition-transform group-hover:translate-x-0.5"
              />
            </button>
          </div>

          <div class="shrink-0">
            <div
              class="grid grid-cols-2 gap-2.5 rounded-xl border border-brand-100 bg-white p-2.5"
            >
              <div
                v-for="feature in features"
                :key="feature.tab"
                class="flex h-16 w-16 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
              >
                <component :is="feature.icon" :size="22" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="mb-4">
        <h2 class="text-lg font-semibold tracking-tight text-ink-900">
          {{ t("home.exploreTitle") }}
        </h2>
        <p class="mt-1 text-sm text-ink-500">{{ t("home.exploreSubtitle") }}</p>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <button
          v-for="feature in features"
          :key="feature.tab"
          class="surface group flex items-start gap-4 p-5 text-left transition-colors duration-200 hover:border-brand-200 hover:bg-brand-50/40"
          @click="emit('navigate', feature.tab)"
        >
          <span
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-white"
          >
            <component :is="feature.icon" :size="19" />
          </span>
          <span class="min-w-0">
            <span class="block text-sm font-semibold text-ink-900">
              {{ t(`feature.${feature.key}`) }}
            </span>
            <span class="mt-0.5 block text-sm text-ink-500">
              {{ t(`feature.${feature.key}Desc`) }}
            </span>
          </span>
          <ArrowRight
            :size="16"
            class="ml-auto shrink-0 self-center text-ink-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand-600"
          />
        </button>
      </div>
    </div>
  </div>
</template>
