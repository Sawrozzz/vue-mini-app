<script setup lang="ts">
import { Fingerprint, ShieldCheck } from "lucide-vue-next";
import TabBiometricCard from "./TabBiometricCard.vue";

defineProps<{
  biometric: SdkDeviceBiometricResult | null;
  biometricLoading: boolean;
  biometricError: string | null;
  onAuthenticate: () => void;
  webBiometric: SdkDeviceBiometricResult | null;
  webBiometricLoading: boolean;
  webBiometricError: string | null;
  onAuthenticateWeb: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-10">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-full text-emerald-600 text-xs font-medium mb-4">
          <Fingerprint :size="14" />
          Biometric
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Biometric Auth</h1>
        <p class="text-slate-400 text-sm mt-2">
          Authenticate with your fingerprint or face
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TabBiometricCard
          title="WITH SDK"
          color="emerald"
          :biometric="biometric"
          :is-loading="biometricLoading"
          :error="biometricError"
          :on-action="onAuthenticate"
          action-label="Authenticate with SDK"
        >
          <template #icon><Fingerprint :size="14" /></template>
          <template #action-icon><Fingerprint :size="16" /></template>
        </TabBiometricCard>

        <TabBiometricCard
          title="WITHOUT SDK"
          color="sky"
          :biometric="webBiometric"
          :is-loading="webBiometricLoading"
          :error="webBiometricError"
          :on-action="onAuthenticateWeb"
          action-label="Authenticate (WebAuthn)"
        >
          <template #icon><ShieldCheck :size="14" /></template>
          <template #action-icon><ShieldCheck :size="16" /></template>
        </TabBiometricCard>
      </div>
    </div>
  </div>
</template>
