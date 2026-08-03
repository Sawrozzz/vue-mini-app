<script setup lang="ts">
import { IdCard } from "lucide-vue-next";
import type { DriverLicense } from "../../types";
import { useAppearance } from "../../composables/useAppearance";
import { useT } from "../../composables/useT";

defineProps<{
  userName: string;
  license: DriverLicense | null;
}>();

const { theme } = useAppearance();
const { language, t } = useT();
</script>

<template>
  <div
    class="flex items-center justify-between border-b border-line bg-white px-6 py-4"
  >
    <div class="flex items-center gap-3">
      <div
        class="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600"
      >
        <IdCard :size="20" />
      </div>
      <div>
        <h1 class="text-sm font-semibold tracking-tight text-ink-900">
          {{ t("app.title") }}
        </h1>
        <p class="text-xs text-ink-500">
          {{ t("app.greeting", { name: userName }) }}
        </p>
      </div>
    </div>
    <div class="flex items-center gap-2">
      <span class="chip border-line bg-ink-50 text-ink-600">{{ language }}</span>
      <span class="chip border-line bg-ink-50 text-ink-600">{{ theme.mode }}</span>
      <span
        v-if="license"
        :class="[
          'chip',
          license.status === 'Active'
            ? 'border-brand-100 bg-brand-50 text-brand-700'
            : 'border-red-100 bg-red-50 text-red-600',
        ]"
      >
        {{ license.status }}
      </span>
    </div>
  </div>
</template>
