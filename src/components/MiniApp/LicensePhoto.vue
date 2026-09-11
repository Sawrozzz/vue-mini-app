<script setup lang="ts">
import type { DriverLicense } from "../../types";

defineProps<{
  license: DriverLicense;
}>();
</script>

<template>
  <div class="flex flex-col items-center text-center sm:text-left">
    <div
      class="w-28 h-36 bg-slate-200 rounded-xl overflow-hidden shadow-sm border-2 border-white ring-1 ring-slate-200"
    >
      <img
        alt="Profile"
        class="w-full h-full object-cover"
        :src="
          license.photoUrl ||
          'https://thumbs.dreamstime.com/b/man-feeling-suspicious-face-expression-emotion-hesitating-facial-studio-shot-white-isolated-background-copy-space-90927117.jpg'
        "
      />
    </div>
    <p class="mt-3 font-bold text-slate-800 text-sm leading-tight">
      {{ license.firstName }} {{ license.lastName }}
    </p>
    <p class="text-[11px] text-slate-400 font-medium">
      {{ license.licenseNumber }}
    </p>
  </div>
</template>
