<script setup lang="ts">
import {
  ArrowLeft,
  ChevronsDown,
  Layers,
  Radio,
  Smartphone,
} from "lucide-vue-next";
import { useRoute, useRouter } from "vue-router";

const ROUTER_ROOT = "/router";

const props = defineProps<{
  depth: number;
  canGoBack: boolean;
  log: string[];
  onBack: () => void;
}>();

const router = useRouter();
const route = useRoute();

function pushDeeper(): void {
  router.push(`${route.path.replace(/\/$/, "")}/level-${props.depth + 1}`);
}

function handleNavigate(): void {
  router.replace(ROUTER_ROOT);
}
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-2xl mx-auto">
      <div class="text-center mb-8">
        <div
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-medium mb-4"
        >
          <Radio :size="14" />
          navigation.router
        </div>
        <h1 class="text-3xl font-bold text-slate-800">
          Native Back Button
        </h1>
        <p class="text-slate-400 text-sm mt-2 max-w-md mx-auto">
          Push a few routes, then press the phone's back button. The host asks
          first; this app pops a route and answers
          <code class="font-mono text-slate-500">consumed=true</code>
          until there is nothing left to pop.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
          <div
            class="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wide mb-2"
          >
            <Layers :size="14" />
            Stack depth
          </div>
          <p class="text-3xl font-bold text-slate-800">{{ depth }}</p>
        </div>
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
          <div
            class="flex items-center gap-2 text-slate-400 text-xs font-semibold uppercase tracking-wide mb-2"
          >
            <Smartphone :size="14" />
            Next back press
          </div>
          <p
            :class="`text-sm font-semibold mt-2 ${
              canGoBack ? 'text-emerald-600' : 'text-amber-600'
            }`"
          >
            {{ canGoBack ? "Handled here" : "Exits the mini app" }}
          </p>
        </div>
      </div>

      <div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 mb-6">
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-2">
          Current route
        </p>
        <p class="font-mono text-sm text-slate-700 break-all mb-5">
          {{ route.path }}
        </p>

        <div class="flex flex-wrap gap-3">
          <button
            class="inline-flex items-center gap-2 bg-linear-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transition-all duration-300 hover:scale-[1.02]"
            type="button"
            @click="pushDeeper"
          >
            <ChevronsDown :size="16" />
            Push a route
          </button>

          <button
            class="inline-flex items-center gap-2 bg-white text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-all duration-200"
            type="button"
            @click="onBack"
          >
            <ArrowLeft :size="16" />
            Back (same path as the host)
          </button>

          <button
            v-if="route.path !== ROUTER_ROOT"
            class="inline-flex items-center gap-2 text-slate-400 px-3 py-2.5 rounded-xl font-medium text-sm hover:text-slate-600 transition-colors"
            type="button"
            @click="handleNavigate"
          >
            Reset
          </button>
        </div>
      </div>

      <div class="bg-slate-900 rounded-2xl border border-slate-800 shadow-sm p-5">
        <p class="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
          Bridge activity
        </p>
        <p v-if="log.length === 0" class="text-slate-600 text-sm font-mono">
          Nothing yet — push a route or press back.
        </p>
        <ul v-else class="space-y-1.5 max-h-64 overflow-y-auto">
          <li
            v-for="(line, index) in log"
            :key="`${line}-${index}`"
            :class="`font-mono text-xs break-all ${
              index === 0 ? 'text-emerald-400' : 'text-slate-400'
            }`"
          >
            {{ line }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
