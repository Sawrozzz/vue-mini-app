<script setup lang="ts">
import ErrorBoundary from "./components/ErrorBoundary.vue";
import MiniApp from "./components/MiniApp/index.vue";
import PlatformSDKProvider from "./components/PlatformSDKProvider.vue";
import "./index.css";
</script>

<template>
  <ErrorBoundary>
    <PlatformSDKProvider>
      <MiniApp />
    </PlatformSDKProvider>
  </ErrorBoundary>
</template>
