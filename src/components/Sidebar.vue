<script setup lang="ts">
import {
  Home,
  FileText,
  MessageCircle,
  MapPin,
  Camera,
  Image,
  Folder,
  X,
  DownloadIcon,
  Contact,
  Fingerprint,
} from "lucide-vue-next";
import type { Component } from "vue";
import type { TabId } from "../types";

defineProps<{
  activeTab: TabId;
  userName: string;
  open: boolean;
}>();

const emit = defineEmits<{
  (e: "tabChange", tab: TabId): void;
  (e: "toggle"): void;
}>();

const tabs: { id: TabId; label: string; icon: Component }[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "test-api", label: "Test Api", icon: FileText },
  { id: "chat", label: "Chat Here", icon: MessageCircle },
  { id: "location", label: "Location", icon: MapPin },
  { id: "camera", label: "Camera", icon: Camera },
  { id: "gallery", label: "Gallery", icon: Image },
  { id: "files", label: "Files", icon: Folder },
  { id: "download", label: "Download", icon: DownloadIcon },
  { id: "contact", label: "Contact", icon: Contact },
  { id: "biometric", label: "Biometric", icon: Fingerprint },
];

function selectTab(tab: TabId) {
  emit("tabChange", tab);
  if (window.innerWidth < 768) emit("toggle");
}
</script>

<template>
  <div
    v-if="open"
    class="absolute inset-0 z-40 bg-ink-900/30 md:hidden"
    @click="emit('toggle')"
  />

  <aside
    :class="[
      'flex shrink-0 flex-col border-r border-line bg-white',
      'absolute inset-y-0 left-0 z-50',
      'transform transition-transform duration-300 ease-in-out',
      open ? 'translate-x-0' : '-translate-x-full',
      'md:sticky md:inset-auto md:z-auto',
      'md:transform-none md:transition-all md:duration-300',
      open ? 'md:w-64' : 'md:w-0 md:min-w-0 md:overflow-hidden md:border-r-0',
    ]"
  >
    <div class="flex items-center justify-between border-b border-line p-4">
      <div class="flex items-center gap-3" :class="{ 'md:hidden': !open }">
        <div
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500"
        >
          <span class="text-xs font-bold tracking-tight text-white">MP</span>
        </div>
        <div class="min-w-0">
          <h1 class="text-sm font-semibold leading-tight tracking-tight text-ink-900">
            Mini App
          </h1>
          <p class="text-[11px] text-ink-400">Playground</p>
        </div>
      </div>
      <button
        class="flex h-7 w-7 items-center justify-center rounded-lg text-ink-400 transition-colors hover:bg-canvas hover:text-ink-700 md:hidden"
        @click="emit('toggle')"
      >
        <X :size="16" />
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-3">
      <p class="section-label px-3 pb-2" :class="{ 'md:hidden': !open }">
        Navigation
      </p>
      <nav class="space-y-0.5">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          :class="[
            'group relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200',
            activeTab === tab.id
              ? 'bg-brand-50 font-semibold text-brand-700'
              : 'font-medium text-ink-600 hover:bg-canvas hover:text-ink-900',
            !open ? 'md:justify-center md:px-2' : '',
          ]"
          @click="selectTab(tab.id)"
        >
          <span
            v-if="activeTab === tab.id"
            class="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-brand-500"
            :class="{ 'md:hidden': !open }"
          />
          <component
            :is="tab.icon"
            :size="17"
            :class="[
              'shrink-0 transition-colors duration-200',
              activeTab === tab.id
                ? 'text-brand-600'
                : 'text-ink-400 group-hover:text-ink-600',
            ]"
          />
          <span :class="{ 'md:hidden': !open }">{{ tab.label }}</span>
        </button>
      </nav>
    </div>

    <div class="border-t border-line p-4" :class="{ 'md:hidden': !open }">
      <div class="flex items-center gap-3">
        <div
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-700"
        >
          {{ userName[0]?.toUpperCase() || "G" }}
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium leading-tight text-ink-800">
            {{ userName }}
          </p>
          <p class="mt-0.5 flex items-center gap-1.5 text-xs text-ink-400">
            <span class="inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />
            Online
          </p>
        </div>
      </div>
    </div>
  </aside>
</template>
