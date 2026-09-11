<script setup lang="ts">
import { Phone, User, Users } from "lucide-vue-next";
import TabContactsCard from "./TabContactsCard.vue";

defineProps<{
  contact: SdkDeviceContactResult | null;
  contactLoading: boolean;
  contactError: string | null;
  onOpenContactPicker: () => void;
  webContact: SdkDeviceContactResult | null;
  webContactLoading: boolean;
  webContactError: string | null;
  onOpenWebContactPicker: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-xs font-medium mb-4">
          <Phone :size="14" />
          Contacts
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Contacts</h1>
        <p class="text-slate-400 text-sm mt-2">
          Pick a contact and preview it instantly
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabContactsCard
          title="WITH SDK"
          color="indigo"
          :contact="contact"
          :is-loading="contactLoading"
          :error="contactError"
          :on-action="onOpenContactPicker"
          action-label="Open Contact Picker"
        >
          <template #icon><Users :size="14" /></template>
          <template #action-icon><Users :size="16" /></template>
        </TabContactsCard>

        <TabContactsCard
          title="WITHOUT SDK"
          color="teal"
          :contact="webContact"
          :is-loading="webContactLoading"
          :error="webContactError"
          :on-action="onOpenWebContactPicker"
          action-label="Pick Contact"
        >
          <template #icon><User :size="14" /></template>
          <template #action-icon><User :size="16" /></template>
        </TabContactsCard>
      </div>
    </div>
  </div>
</template>
