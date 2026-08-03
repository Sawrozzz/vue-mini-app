<script setup lang="ts">
import PlatformSDKProvider from "./providers/PlatformSDKProvider.vue";
import MiniApp from "./components/MiniApp/MiniApp.vue";

defineProps<{ initialPath?: string }>();
</script>

<template>
  <PlatformSDKProvider>
    <MiniApp :initial-path="initialPath" />
  </PlatformSDKProvider>
</template>
