import type { InjectionKey, Ref } from "vue";

export interface SDKContextValue {
  sdk: Ref<MiniAppSdk | null>;
  user: Ref<SdkPlatformUser | null>;
  isReady: Ref<boolean>;
  error: Ref<Error | null>;
}

export const SDK_CONTEXT_KEY: InjectionKey<SDKContextValue> =
  Symbol("platform-sdk");
