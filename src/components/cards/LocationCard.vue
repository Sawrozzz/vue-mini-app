<script setup lang="ts">
import { computed, type Component } from "vue";
import { MapPin, Loader, CircleAlert } from "lucide-vue-next";
import LocationDataGrid from "./LocationDataGrid.vue";
import { accentStyles, type Accent } from "../../utils/accent";

const props = defineProps<{
  title: string;
  icon: Component;
  accent: Accent;
  location: SdkDeviceLocationResult | null;
  isLoading: boolean;
  error: string;
}>();

const emit = defineEmits<{ (e: "view"): void }>();

const styles = computed(() => accentStyles(props.accent));
</script>

<template>
  <section class="surface p-6">
    <span class="chip" :class="styles.chip">
      <component :is="icon" :size="12" />
      {{ title }}
    </span>

    <div class="mt-5">
      <div v-if="isLoading && !location" class="flex flex-col items-center py-6">
        <Loader :size="22" :class="['mb-3 animate-spin', styles.loader]" />
        <p class="text-xs text-ink-400">Fetching location...</p>
      </div>
      <template v-else>
        <div v-if="error && !location" class="alert-error mb-4">
          <CircleAlert :size="14" class="mt-0.5 shrink-0" />
          <p>{{ error }}</p>
        </div>
        <LocationDataGrid v-if="location" :location="location" />
      </template>

      <button
        v-if="!isLoading"
        class="btn mt-4 w-full"
        :class="styles.button"
        @click="emit('view')"
      >
        <MapPin :size="15" />
        View Location
      </button>
    </div>
  </section>
</template>
