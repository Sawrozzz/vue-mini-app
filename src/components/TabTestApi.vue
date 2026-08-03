<script setup lang="ts">
import {
  CircleAlert,
  ShieldCheck,
  Globe,
  Loader,
  Database,
} from "lucide-vue-next";
import PageHeader from "./PageHeader.vue";
import LicenseCard from "./MiniApp/LicenseCard.vue";
import UserDataGrid from "./cards/UserDataGrid.vue";
import type { DriverLicense, User } from "../types";

defineProps<{
  license: DriverLicense | null;
  loading: boolean;
  error: string;
  userData: User | null;
  loadUser: boolean;
  userError: string | null;
}>();

const emit = defineEmits<{
  (e: "fetchLicense"): void;
  (e: "fetchUser"): void;
}>();
</script>

<template>
  <div class="min-h-full px-6 py-8 md:px-10 md:py-12">
    <div class="mx-auto max-w-4xl">
      <PageHeader
        :icon="Database"
        label="API Integration"
        title="Data Fetch"
        subtitle="Fetch data via SDK or public API"
      />

      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <section class="surface p-6">
          <span class="chip border-brand-100 bg-brand-50 text-brand-700">
            <ShieldCheck :size="12" />
            With SDK
          </span>
          <div class="mt-5">
            <LicenseCard
              :license="license"
              :loading="loading"
              :error="error"
              @fetch-license="emit('fetchLicense')"
            />
          </div>
        </section>

        <section class="surface p-6">
          <span class="chip border-line bg-ink-50 text-ink-600">
            <Globe :size="12" />
            Without SDK
          </span>

          <div class="mt-5">
            <div
              v-if="loadUser && !userData"
              class="flex flex-col items-center py-6"
            >
              <Loader :size="22" class="mb-3 animate-spin text-ink-400" />
              <p class="text-xs text-ink-400">Fetching user data...</p>
            </div>
            <template v-else>
              <div v-if="userError && !userData" class="alert-error mb-4">
                <CircleAlert :size="14" class="mt-0.5 shrink-0" />
                <p>{{ userError }}</p>
              </div>
              <UserDataGrid v-if="userData" :user="userData" />
            </template>

            <button
              v-if="!loadUser"
              class="btn btn-neutral mt-4 w-full"
              @click="emit('fetchUser')"
            >
              <Globe :size="15" />
              Fetch User
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
