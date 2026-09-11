<script setup lang="ts">
import { computed } from "vue";
import { Loader, X } from "lucide-vue-next";

const props = defineProps<{
  title: string;
  color: "amber" | "pink";
  camera: SdkDeviceCameraResult | null;
  isLoading: boolean;
  error: string | null;
  onAction: () => void;
  actionLabel: string;
}>();

console.log("CAMERA FILE ", props.camera);

const badge = computed(() =>
  props.color === "amber"
    ? "bg-amber-50 border-amber-100 text-amber-600"
    : "bg-pink-50 border-pink-100 text-pink-600",
);

const loaderColor = computed(() =>
  props.color === "amber" ? "text-amber-500" : "text-pink-500",
);

const btnGradient = computed(() =>
  props.color === "amber"
    ? "from-amber-600 to-orange-600 shadow-amber-600/25 hover:shadow-amber-600/40"
    : "from-pink-600 to-rose-600 shadow-pink-600/25 hover:shadow-pink-600/40",
);

const imageSrc = computed(() => {
  const url = props.camera?.url;
  if (
    url?.startsWith("data:") ||
    url?.startsWith("blob:") ||
    url?.startsWith("http://") ||
    url?.startsWith("https://")
  ) {
    return url;
  }
  return url ? `data:${props.camera?.mimeType};base64,${url}` : null;
});
</script>

<template>
  <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
    <div class="flex items-center gap-2 mb-6">
      <div
        :class="`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${badge}`"
      >
        <slot name="icon" />
        {{ title }}
      </div>
    </div>

    <div v-if="isLoading && !camera" class="flex flex-col items-center py-6">
      <Loader :class="`${loaderColor} animate-spin mb-3`" :size="24" />
      <p class="text-slate-400 text-xs">Opening camera...</p>
    </div>
    <div v-else>
      <div
        v-if="error && !camera"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <X :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="camera && imageSrc" class="space-y-4 mb-4">
        <div
          class="rounded-2xl overflow-hidden border border-slate-100 bg-slate-50"
        >
          <img
            :alt="camera.fileName || 'Camera preview'"
            class="w-full max-h-56 object-contain mx-auto"
            :src="imageSrc ?? undefined"
          />
        </div>
        <div class="grid grid-cols-3 gap-2">
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              File
            </p>
            <p class="text-slate-700 font-semibold text-xs truncate">
              {{ camera.fileName || "—" }}
            </p>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              Type
            </p>
            <p class="text-slate-700 font-semibold text-xs truncate">
              {{ camera.mimeType || "—" }}
            </p>
          </div>
          <div class="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p
              class="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5"
            >
              Size
            </p>
            <p class="text-slate-700 font-semibold text-xs">
              {{ ((camera.byteSize ?? 0) / 1024).toFixed(1) }} KB
            </p>
          </div>
        </div>
      </div>
    </div>

    <button
      v-if="!isLoading"
      :class="`w-full group bg-linear-to-r ${btnGradient} text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2`"
      type="button"
      @click="onAction"
    >
      <slot name="action-icon" />
      {{ camera ? "Capture Again" : actionLabel }}
    </button>
  </div>
</template>
