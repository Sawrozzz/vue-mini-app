<script setup lang="ts">
import type { DriverLicense } from "../../types";

defineProps<{ license: DriverLicense }>();
</script>

<template>
  <div class="grid w-full flex-1 grid-cols-2 gap-x-4 gap-y-3 text-xs">
    <div>
      <p class="field-label">Class</p>
      <p class="mt-0.5 font-semibold text-ink-800">{{ license.licenseClass }}</p>
    </div>
    <div>
      <p class="field-label">Expires</p>
      <p class="mt-0.5 font-semibold text-red-600">{{ license.expiryDate }}</p>
    </div>
    <div>
      <p class="field-label">DOB</p>
      <p class="mt-0.5 font-semibold text-ink-800">{{ license.dateOfBirth }}</p>
    </div>
    <div>
      <p class="field-label">Blood</p>
      <p class="mt-0.5 font-semibold text-ink-800">{{ license.bloodGroup }}</p>
    </div>
    <div class="col-span-2 border-t border-line pt-3">
      <p class="field-label">Categories</p>
      <p class="mt-0.5 font-medium text-ink-600">
        {{ license.vehicleCategories.join(", ") }}
      </p>
    </div>
  </div>
</template>
