<script setup lang="ts">
import type { DriverLicense } from "../../types";

defineProps<{ license: DriverLicense }>();
</script>

<template>
  <div
    class="flex items-center justify-between rounded-lg border border-line bg-canvas p-4"
  >
    <div>
      <p class="field-label">Official Signature</p>
      <p class="mt-0.5 text-xs text-ink-400">Digitally Verified ID</p>
    </div>
    <img
      :src="license.signatureUrl"
      alt="Signature"
      class="h-10 object-contain mix-blend-multiply opacity-80"
    />
  </div>
</template>
