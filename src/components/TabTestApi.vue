<script setup lang="ts">
import {
  Building,
  FileText,
  Globe,
  Link2,
  Loader,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User as UserIcon,
} from "lucide-vue-next";
import type { DriverLicense, User } from "../types";
import LicenseCard from "./MiniApp/LicenseCard.vue";

defineProps<{
  license: DriverLicense | null;
  loading: boolean;
  error: string;
  onFetchLicense: () => void;
  userData: User | null;
  loadUser: boolean;
  userError: string | null;
  onFetchUser: () => void;
}>();
</script>

<template>
  <div class="min-h-full p-6 md:p-10 lg:p-14">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-8">
        <div
          class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-medium mb-4"
        >
          <ShieldCheck :size="14" />
          API Integration
        </div>
        <h1 class="text-3xl font-bold text-slate-800">Data Fetch</h1>
        <p class="text-slate-400 text-sm mt-2">
          Fetch data via SDK or public API
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          class="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden"
        >
          <div class="p-6">
            <div
              class="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full text-blue-600 text-xs font-medium mb-6"
            >
              <ShieldCheck :size="14" />
              WITH SDK
            </div>
            <LicenseCard
              :error="error"
              :license="license"
              :loading="loading"
              :on-fetch-license="onFetchLicense"
            />
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
          <div
            class="inline-flex items-center gap-2 px-3 py-1.5 bg-cyan-50 border border-cyan-100 rounded-full text-cyan-600 text-xs font-medium mb-6"
          >
            <Globe :size="14" />
            WITHOUT SDK
          </div>

          <div v-if="loadUser && !userData" class="flex flex-col items-center py-6">
            <Loader class="text-cyan-500 animate-spin mb-3" :size="24" />
            <p class="text-slate-400 text-xs">Fetching user data...</p>
          </div>
          <div v-else>
            <div
              v-if="userError && !userData"
              class="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-start gap-3 mb-4"
            >
              <span class="text-rose-500 mt-0.5 shrink-0">
                <FileText :size="14" />
              </span>
              <p class="text-rose-600 text-xs">{{ userError }}</p>
            </div>
            <div v-if="userData" class="space-y-3">
              <div
                class="relative bg-linear-to-br from-cyan-50 to-teal-50 rounded-2xl p-5 border border-cyan-200 flex items-center gap-4"
              >
                <div
                  class="w-16 h-16 bg-linear-to-br from-cyan-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20"
                >
                  <UserIcon class="text-white" :size="32" />
                </div>
                <div>
                  <p class="text-lg font-bold text-slate-800">
                    {{ userData.name }}
                  </p>
                  <p class="text-cyan-600 text-sm font-medium">
                    {{ `@${userData.username}` }}
                  </p>
                </div>
              </div>

              <div class="divide-y border-t border-b border-slate-100">
                <div class="grid grid-cols-2 gap-x-4">
                  <div class="py-2.5">
                    <p
                      class="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"
                    >
                      <Mail :size="12" />
                      Email
                    </p>
                    <p class="font-medium text-slate-800 mt-0.5 text-sm">
                      {{ userData.email }}
                    </p>
                  </div>
                  <div class="py-2.5">
                    <p
                      class="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"
                    >
                      <Phone :size="12" />
                      Phone
                    </p>
                    <p class="font-medium text-slate-800 mt-0.5 text-sm">
                      {{ userData.phone }}
                    </p>
                  </div>
                </div>
                <div class="py-2.5">
                  <p
                    class="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"
                  >
                    <Link2 :size="12" />
                    Website
                  </p>
                  <p class="font-medium text-slate-800 mt-0.5 text-sm">
                    {{ userData.website }}
                  </p>
                </div>
                <div class="py-2.5">
                  <p
                    class="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"
                  >
                    <MapPin :size="12" />
                    Address
                  </p>
                  <p class="font-medium text-slate-800 mt-0.5 text-sm">
                    {{
                      `${userData.address.street}, ${userData.address.suite}, ${userData.address.city}, ${userData.address.zipcode}`
                    }}
                  </p>
                </div>
                <div class="py-2.5">
                  <p
                    class="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"
                  >
                    <Building :size="12" />
                    Company
                  </p>
                  <p class="font-medium text-slate-800 mt-0.5 text-sm">
                    {{
                      `${userData.company.name} — ${userData.company.catchPhrase}`
                    }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            v-if="!loadUser"
            class="w-full bg-linear-to-r from-cyan-600 to-teal-600 text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-cyan-600/25 hover:shadow-cyan-600/40 transition-all duration-300 hover:scale-[1.02] inline-flex items-center justify-center gap-2 mt-4"
            type="button"
            @click="onFetchUser"
          >
            <Globe :size="16" />
            Fetch User
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
