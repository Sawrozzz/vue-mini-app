<script setup lang="ts">
import { Phone, User, Users } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import ContactCard from "./cards/ContactCard.vue";

defineProps<{
  contact: SdkDeviceContactResult | null;
  contactLoading: boolean;
  contactError: string | null;
  webContact: SdkDeviceContactResult | null;
  webContactLoading: boolean;
  webContactError: string | null;
}>();

const emit = defineEmits<{
  (e: "openContactPicker"): void;
  (e: "openWebContactPicker"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Phone"
        label="Contacts"
        title="Contacts"
        subtitle="Pick a contact and preview it instantly"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <ContactCard
          title="With SDK"
          :icon="Users"
          accent="brand"
          :contact="contact"
          :is-loading="contactLoading"
          :error="contactError"
          action-label="Open Contact Picker"
          :action-icon="Users"
          @action="emit('openContactPicker')"
        />

        <ContactCard
          title="Without SDK"
          :icon="User"
          accent="neutral"
          :contact="webContact"
          :is-loading="webContactLoading"
          :error="webContactError"
          action-label="Pick Contact"
          :action-icon="User"
          @action="emit('openWebContactPicker')"
        />
      </div>
    </div>
  </div>
</template>
