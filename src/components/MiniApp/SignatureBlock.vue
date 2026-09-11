<script setup lang="ts">
import type { DriverLicense } from "../../types";

defineProps<{
  license: DriverLicense;
}>();
</script>

<template>
  <div
    class="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-100"
  >
    <div>
      <p
        class="text-[11px] font-bold uppercase tracking-wider text-slate-400"
      >
        Official Signature
      </p>
      <p class="text-xs text-slate-400 mt-0.5">Digitally Verified ID</p>
    </div>
    <img
      alt="Signature"
      class="h-10 object-contain mix-blend-multiply opacity-80"
      :src="license.signatureUrl"
    />
  </div>
</template>
