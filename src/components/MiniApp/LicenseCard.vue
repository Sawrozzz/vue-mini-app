<script setup lang="ts">
import { CircleAlert } from "lucide-vue-next";
import type { DriverLicense } from "../../types";
import LicensePhoto from "./LicensePhoto.vue";
import LicenseQuickDetails from "./LicenseQuickDetails.vue";
import LicenseDetails from "./LicenseDetails.vue";
import SignatureBlock from "./SignatureBlock.vue";

defineProps<{
  license: DriverLicense | null;
  loading: boolean;
  error: string;
}>();

const emit = defineEmits<{ (e: "fetchLicense"): void }>();
</script>

<template>
  <div>
    <button v-if="loading && !license" disabled class="btn btn-brand w-full">
      Loading License...
    </button>
    <template v-else>
      <div v-if="error && !license" class="alert-error mb-4">
        <CircleAlert :size="14" class="mt-0.5 shrink-0" />
        <p>{{ error }}</p>
      </div>
      <div v-if="license" class="mb-4 space-y-5">
        <div
          class="flex flex-col items-center gap-5 rounded-lg border border-line bg-canvas p-5 sm:flex-row sm:items-start"
        >
          <LicensePhoto :license="license" />
          <LicenseQuickDetails :license="license" />
        </div>
        <LicenseDetails :license="license" />
        <SignatureBlock :license="license" />
      </div>
    </template>

    <button v-if="!loading" class="btn btn-brand w-full" @click="emit('fetchLicense')">
      {{ license ? "Refresh License" : "Show My Driving License" }}
    </button>
  </div>
</template>
