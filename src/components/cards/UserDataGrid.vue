<script setup lang="ts">
import {
  Building,
  Link2,
  Mail,
  MapPin,
  Phone,
  User as UserIcon,
} from "lucide-vue-next";
import type { User } from "../../types";
import DetailItem from "./DetailItem.vue";

defineProps<{ user: User }>();
</script>

<template>
  <div class="space-y-3">
    <div
      class="flex items-center gap-4 rounded-lg border border-line bg-canvas p-4"
    >
      <div
        class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-600"
      >
        <UserIcon :size="22" />
      </div>
      <div class="min-w-0">
        <p class="text-sm font-semibold text-ink-900">{{ user.name }}</p>
        <p class="text-xs text-ink-500">@{{ user.username }}</p>
      </div>
    </div>

    <div class="divide-y divide-line border-y border-line">
      <div class="grid grid-cols-2 gap-x-4">
        <DetailItem :icon="Mail" label="Email" :value="user.email" />
        <DetailItem :icon="Phone" label="Phone" :value="user.phone" />
      </div>
      <DetailItem :icon="Link2" label="Website" :value="user.website" />
      <DetailItem
        :icon="MapPin"
        label="Address"
        :value="`${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`"
      />
      <DetailItem
        :icon="Building"
        label="Company"
        :value="`${user.company.name} — ${user.company.catchPhrase}`"
      />
    </div>
  </div>
</template>
