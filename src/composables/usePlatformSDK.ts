import { inject } from "vue";
import type { SdkState } from "../plugins/sdk";
import { SdkKey } from "../plugins/sdk";

export function usePlatformSDK(): SdkState & { sdk: MiniAppSdk } {
  const state = inject(SdkKey, null);
  if (!state?.sdk) {
    throw new Error("usePlatformSDK must be used within PlatformSDKProvider");
  }
  return state as SdkState & { sdk: MiniAppSdk };
}
