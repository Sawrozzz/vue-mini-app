import { inject } from "vue";
import { SDK_CONTEXT_KEY, type SDKContextValue } from "../context/sdkContext";

export function usePlatformSDK(): SDKContextValue {
  const ctx = inject(SDK_CONTEXT_KEY, null);
  if (!ctx) {
    throw new Error("usePlatformSDK must be used within PlatformSDKProvider");
  }
  return ctx;
}
