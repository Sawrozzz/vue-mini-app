<script setup lang="ts">
import type { DriverLicense } from "../../types";
import Info from "../Info.vue";

defineProps<{
  license: DriverLicense;
}>();
</script>

<template>
  <div class="divide-y divide-slate-100 border-t border-b py-2">
    <div class="grid grid-cols-2 gap-x-4">
      <Info label="Gender" :value="license.gender" />
      <Info label="Issue Date" :value="license.issueDate" />
    </div>
    <Info
      label="Address"
      :value="`${license.address.street}, ${license.address.city}, ${license.address.state}`"
    />
    <Info label="Issuing Authority" :value="license.issuingAuthority" />
    <div class="grid grid-cols-2 gap-x-4">
      <Info label="Restrictions" :value="license.restrictions || 'None'" />
      <Info
        label="Organ Donor"
        :value="license.isOrganDonor ? '❤️ Yes' : 'No'"
      />
    </div>
  </div>
</template>
