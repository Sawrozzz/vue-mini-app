<script setup lang="ts">
import { RouterView } from "vue-router";
import PlatformSDKProvider from "./providers/PlatformSDKProvider.vue";

defineProps<{ initialPath?: string }>();
</script>

<template>
  <PlatformSDKProvider>
    <RouterView />
  </PlatformSDKProvider>
</template>
