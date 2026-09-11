<script setup lang="ts">
import type { DriverLicense } from "../../types";
import { useAppearance } from "../../composables/useAppearance";
import { useT } from "../../composables/useT";

defineProps<{
  userName: string;
  license: DriverLicense | null;
}>();

const { theme } = useAppearance();
const { language, t } = useT();
</script>

<template>
  <div
    class="bg-slate-900 px-6 py-5 text-white flex items-center justify-between"
  >
    <div class="flex items-center gap-3">
      <div
        class="bg-slate-800 p-2.5 rounded-xl text-xl border border-slate-700"
      >
        🪪
      </div>
      <div>
        <h1
          class="text-sm font-semibold tracking-wide uppercase text-slate-400"
        >
          {{ t("app.title") }}
        </h1>
        <p class="text-xs text-slate-500">
          {{ t("app.greeting", { name: userName }) }}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span
        class="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300"
      >
        {{ language }}
      </span>
      <span
        class="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300"
      >
        {{ theme.mode }}
      </span>
    </div>
    <span
      v-if="license"
      :class="`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
        license.status === 'Active'
          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
      }`"
    >
      ● {{ license.status }}
    </span>
  </div>
</template>
