import type { InjectionKey } from "vue";

export interface SdkState {
  sdk: MiniAppSdk | null;
  user: SdkPlatformUser | null;
  isReady: boolean;
  error: Error | null;
}

export const SdkKey: InjectionKey<SdkState> = Symbol("sdk");
