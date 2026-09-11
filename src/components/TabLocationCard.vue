<script setup lang="ts">
import { computed } from "vue";
import { Loader, MapPin } from "lucide-vue-next";

const props = defineProps<{
  title: string;
  color: "emerald" | "indigo";
  location: SdkDeviceLocationResult | null;
  isLoading: boolean;
  error: string;
  onView: () => void;
}>();

const badge = computed(() =>
  props.color === "emerald"
    ? "bg-emerald-50 border-emerald-100 text-emerald-600"
    : "bg-indigo-50 border-indigo-100 text-indigo-600",
);

const loaderColor = computed(() =>
  props.color === "emerald" ? "text-emerald-500" : "text-indigo-500",
);

const btnGradient = computed(() =>
  props.color === "emerald"
    ? "from-emerald-600 to-teal-600 shadow-emerald-600/25 hover:shadow-emerald-600/40"
    : "from-indigo-600 to-blue-600 shadow-indigo-600/25 hover:shadow-indigo-600/40",
);
</script>

<template>
  <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-8">
    <div class="flex items-center gap-2 mb-6">
      <div
        :class="`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${badge}`"
      >
        <slot name="icon" />
        {{ title }}
      </div>
    </div>

    <div v-if="isLoading && !location" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Fetching location...</p>
    </div>
    <div v-else>
      <div
        v-if="error && !location"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <MapPin :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="location" class="grid grid-cols-2 gap-3">
        <div class="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <p
            class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1"
          >
            Latitude
          </p>
          <p class="text-slate-800 font-semibold text-sm font-mono">
            {{ location.latitude }}
          </p>
        </div>
        <div class="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <p
            class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1"
          >
            Longitude
          </p>
          <p class="text-slate-800 font-semibold text-sm font-mono">
            {{ location.longitude }}
          </p>
        </div>
        <div
          v-if="location.accuracy !== undefined"
          class="bg-slate-50 rounded-xl p-4 border border-slate-100"
        >
          <p
            class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1"
          >
            Accuracy
          </p>
          <p class="text-slate-800 font-semibold text-sm font-mono">
            {{ location.accuracy }}m
          </p>
        </div>
        <div
          v-if="location.timestamp"
          class="bg-slate-50 rounded-xl p-4 border border-slate-100"
        >
          <p
            class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1"
          >
            Timestamp
          </p>
          <p class="text-slate-800 font-semibold text-sm font-mono truncate">
            {{ new Date(location.timestamp).toLocaleString() }}
          </p>
        </div>
      </div>
    </div>

    <button
      v-if="!isLoading"
      :class="`w-full group bg-linear-to-r ${btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2 mt-4`"
      type="button"
      @click="onView"
    >
      <MapPin :size="16" />
      View Location
    </button>
  </div>
</template>
