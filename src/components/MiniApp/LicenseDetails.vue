<script setup lang="ts">
import type { DriverLicense } from "../../types";
import InfoItem from "../InfoItem.vue";

defineProps<{ license: DriverLicense }>();
</script>

<template>
  <div class="divide-y divide-line border-y border-line py-1">
    <div class="grid grid-cols-2 gap-x-4">
      <InfoItem label="Gender" :value="license.gender" />
      <InfoItem label="Issue Date" :value="license.issueDate" />
    </div>
    <InfoItem
      label="Address"
      :value="`${license.address.street}, ${license.address.city}, ${license.address.state}`"
    />
    <InfoItem label="Issuing Authority" :value="license.issuingAuthority" />
    <div class="grid grid-cols-2 gap-x-4">
      <InfoItem label="Restrictions" :value="license.restrictions || 'None'" />
      <InfoItem
        label="Organ Donor"
        :value="license.isOrganDonor ? 'Yes' : 'No'"
      />
    </div>
  </div>
</template>
