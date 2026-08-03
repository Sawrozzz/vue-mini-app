<script setup lang="ts">
import type { DriverLicense } from "../../types";

const props = defineProps<{ license: DriverLicense }>();

const FALLBACK_PHOTO =
  "https://thumbs.dreamstime.com/b/man-feeling-suspicious-face-expression-emotion-hesitating-facial-studio-shot-white-isolated-background-copy-space-90927117.jpg";

const photoUrl = () => props.license.photoUrl || FALLBACK_PHOTO;
</script>

<template>
  <div class="flex flex-col items-center text-center sm:text-left">
    <div class="h-36 w-28 overflow-hidden rounded-lg border border-line bg-ink-100">
      <img :src="photoUrl()" alt="Profile" class="h-full w-full object-cover" />
    </div>
    <p class="mt-3 text-sm font-semibold leading-tight text-ink-900">
      {{ license.firstName }} {{ license.lastName }}
    </p>
    <p class="text-[11px] font-medium text-ink-400">
      {{ license.licenseNumber }}
    </p>
  </div>
</template>
