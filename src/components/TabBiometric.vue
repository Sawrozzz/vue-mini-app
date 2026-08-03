<script setup lang="ts">
import { Fingerprint, ShieldCheck } from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import BiometricCard from "./cards/BiometricCard.vue";

defineProps<{
  biometric: SdkDeviceBiometricResult | null;
  biometricLoading: boolean;
  biometricError: string | null;
  webBiometric: SdkDeviceBiometricResult | null;
  webBiometricLoading: boolean;
  webBiometricError: string | null;
}>();

const emit = defineEmits<{
  (e: "authenticate"): void;
  (e: "authenticateWeb"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Fingerprint"
        label="Biometric"
        title="Biometric Auth"
        subtitle="Authenticate with your fingerprint or face"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <BiometricCard
          title="With SDK"
          :icon="Fingerprint"
          accent="brand"
          :biometric="biometric"
          :is-loading="biometricLoading"
          :error="biometricError"
          action-label="Authenticate with SDK"
          :action-icon="Fingerprint"
          @action="emit('authenticate')"
        />

        <BiometricCard
          title="Without SDK"
          :icon="ShieldCheck"
          accent="neutral"
          :biometric="webBiometric"
          :is-loading="webBiometricLoading"
          :error="webBiometricError"
          action-label="Authenticate (WebAuthn)"
          :action-icon="ShieldCheck"
          @action="emit('authenticateWeb')"
        />
      </div>
    </div>
  </div>
</template>
