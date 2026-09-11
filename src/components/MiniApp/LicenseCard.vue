<script setup lang="ts">
import { FileText } from "lucide-vue-next";
import type { DriverLicense } from "../../types";
import LicenseDetails from "./LicenseDetails.vue";
import LicensePhoto from "./LicensePhoto.vue";
import LicenseQuickDetails from "./LicenseQuickDetails.vue";
import SignatureBlock from "./SignatureBlock.vue";

defineProps<{
  license: DriverLicense | null;
  loading: boolean;
  error: string;
  onFetchLicense: () => void;
}>();
</script>

<template>
  <div>
    <button
      v-if="loading && !license"
      class="w-full bg-blue-600 text-white py-3.5 rounded-xl font-semibold shadow-sm opacity-50 cursor-not-allowed"
      disabled
      type="button"
    >
      Loading License...
    </button>
    <template v-else>
      <div
        v-if="error && !license"
        class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
      >
        <span class="text-rose-500 mt-0.5 shrink-0">
          <FileText :size="14" />
        </span>
        <p class="text-rose-600 text-xs">{{ error }}</p>
      </div>
      <div v-if="license" class="space-y-6 mb-4">
        <div
          class="relative bg-linear-to-br from-slate-50 to-slate-100/50 rounded-2xl p-5 border border-slate-200 flex flex-col sm:flex-row gap-5 items-center sm:items-start"
        >
          <LicensePhoto :license="license" />
          <LicenseQuickDetails :license="license" />
        </div>
        <LicenseDetails :license="license" />
        <SignatureBlock :license="license" />
      </div>
    </template>

    <button
      v-if="!loading"
      class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold shadow-sm transition"
      type="button"
      @click="onFetchLicense"
    >
      {{ license ? "Refresh License" : "Show My Driving License" }}
    </button>
  </div>
</template>
