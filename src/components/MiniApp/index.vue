<script setup lang="ts">
import { ChevronLeft, Menu } from "lucide-vue-next";
import { computed, ref } from "vue";
import { RouterView, useRoute } from "vue-router";
import { useAppearance } from "../../composables/useAppearance";
import { usePlatformSDK } from "../../composables/usePlatformSDK";
import type { DriverLicense, User } from "../../types";
import Sidebar from "../Sidebar.vue";

const { sdk, user } = usePlatformSDK();
const { theme } = useAppearance();
const route = useRoute();

const sidebarOpen = ref(true);

const loading = ref(false);
const navResult = ref("");
const navLoading = ref(false);
const location = ref<SdkDeviceLocationResult | null>(null);
const loadLocation = ref(false);
const error = ref("");
const browserLocation = ref<SdkDeviceLocationResult | null>(null);
const browserError = ref<string | null>(null);
const loadBrowserLocation = ref(false);
const cameraResponse = ref<SdkDeviceCameraResult | null>(null);
const cameraError = ref<string | null>(null);
const loadCamera = ref(false);
const license = ref<DriverLicense | null>(null);
const userData = ref<User | null>(null);
const loadUser = ref(false);
const userError = ref<string | null>(null);
const gallery = ref<SdkFileModule[] | null>(null);
const galleryLoading = ref(false);
const galleryError = ref<string | null>(null);
const webImages = ref<SdkFileModule[] | null>(null);
const webImagesLoading = ref(false);
const webImagesError = ref<string | null>(null);
const documents = ref<SdkFileModule[] | null>(null);
const documentsLoading = ref(false);
const documentsError = ref<string | null>(null);
const webDocuments = ref<SdkFileModule[] | null>(null);
const webDocumentsLoading = ref(false);
const webDocumentsError = ref<string | null>(null);
const browserCamera = ref<SdkDeviceCameraResult | null>(null);
const browserCameraLoading = ref(false);
const browserCameraError = ref<string | null>(null);
const imageDownload = ref<SdkDeviceDownloadResult | null>(null);
const imageLoading = ref(false);
const imageError = ref<string | null>(null);
const imageDownloadWeb = ref<boolean>(false);
const imageLoadingWeb = ref(false);
const imageErrorWeb = ref<string | null>(null);
const fileDownload = ref<SdkDeviceDownloadResult | null>(null);
const fileLoading = ref(false);
const fileError = ref<string | null>(null);
const fileDownloadWeb = ref<boolean>(false);
const fileLoadingWeb = ref(false);
const fileErrorWeb = ref<string | null>(null);
const contact = ref<SdkDeviceContactResult | null>(null);
const contactLoading = ref(false);
const contactError = ref<string | null>(null);
const webContact = ref<SdkDeviceContactResult | null>(null);
const webContactLoading = ref(false);
const webContactError = ref<string | null>(null);
const biometric = ref<SdkDeviceBiometricResult | null>(null);
const biometricLoading = ref(false);
const biometricError = ref<string | null>(null);
const webBiometric = ref<SdkDeviceBiometricResult | null>(null);
const webBiometricLoading = ref(false);
const webBiometricError = ref<string | null>(null);

const userName = computed<string>(
  () => user?.name ?? user?.fullName ?? "Guest",
);

async function handleHttpGet(): Promise<void> {
  loading.value = true;
  try {
    const res = await sdk.http.post<{
      data: { driverLicense: DriverLicense };
      error?: string;
    }>({
      endpoint: "/api/driving-license",
      // method: "POST",
      body: { method: "GET", path: "/v1/license" },
      headers: { "x-app-id": "mini-revenue-app" },
    });

    if (res.data) {
      license.value = res.data.data.driverLicense;
    } else {
      error.value = "Unknown error";
    }
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
}

async function handleNavigate(): Promise<void> {
  navLoading.value = true;
  navResult.value = "";
  try {
    const payload = {
      purpose: "Want to chat with AI",
      sourceApp: "mini-revenue-app",
      timestamp: Date.now().toString(),
    };
    await sdk.navigation.navigate({
      route: "/",
      app: "chat-mini-app",
      params: payload,
    });
    navResult.value = "Payment workflow initialized!";
  } catch (err) {
    navResult.value = `Error: ${err instanceof Error ? err.message : String(err)}`;
  } finally {
    navLoading.value = false;
  }
}

async function handleViewSdkLocation(): Promise<void> {
  loadLocation.value = true;
  error.value = "";
  location.value = null;

  try {
    const res = await sdk.device.location({
      reason: "To view your current location",
    });

    switch (res.status) {
      case "granted":
        location.value = res.data ?? null;
        break;
      case "denied":
        error.value = "Location permission denied.";
        break;
      case "permanentlyDenied":
        error.value = "Please enable location permission from device settings.";
        break;
      case "restricted":
        error.value = "Location access is restricted on this device.";
        break;
    }
  } catch (err) {
    error.value =
      err instanceof Error ? err.message : "Failed to get location via SDK";
  } finally {
    loadLocation.value = false;
  }
}

function handleViewBrowserLocation(): void {
  loadBrowserLocation.value = true;
  browserError.value = null;
  browserLocation.value = null;

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        browserLocation.value = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date(position.timestamp).toISOString(),
        };
        loadBrowserLocation.value = false;
      },
      (err) => {
        browserError.value = err.message;
        loadBrowserLocation.value = false;
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  } else {
    browserError.value = "Geolocation is not supported by this browser.";
    loadBrowserLocation.value = false;
  }
}

async function handleFetchUser(): Promise<void> {
  loadUser.value = true;
  userError.value = null;
  userData.value = null;
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: User = await res.json();
    userData.value = data;
  } catch (err) {
    userError.value =
      err instanceof Error ? err.message : "Failed to fetch user data";
  } finally {
    loadUser.value = false;
  }
}

async function handleOpenCamera(): Promise<void> {
  loadCamera.value = true;
  cameraResponse.value = null;
  cameraError.value = null;
  try {
    const res = await sdk.device.camera({
      reason: "To capture a photo for verification",
    });
    switch (res.status) {
      case "granted":
        cameraResponse.value = res.data ?? null;
        break;
      case "denied":
        cameraError.value = "Camera permission denied.";
        break;
      case "permanentlyDenied":
        cameraError.value =
          "Please enable camera permission from device settings.";
        break;
      case "restricted":
        cameraError.value = "Camera access is restricted on this device.";
        break;
    }
  } catch (error) {
    cameraError.value =
      error instanceof Error ? error.message : "Failed to open camera.";
  } finally {
    loadCamera.value = false;
  }
}

function handleOpenBrowserCamera(): void {
  browserCameraLoading.value = true;
  browserCameraError.value = null;
  browserCamera.value = null;

  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";

  let cancelled = true;

  const finish = (err?: string) => {
    if (err) browserCameraError.value = err;
    browserCameraLoading.value = false;
    window.removeEventListener("focus", onWindowFocus);
  };

  const onWindowFocus = () => {
    setTimeout(() => {
      if (cancelled) finish("Camera capture cancelled.");
    }, 300);
  };

  window.addEventListener("focus", onWindowFocus);

  input.onchange = () => {
    cancelled = false;
    window.removeEventListener("focus", onWindowFocus);

    if (!input.files || input.files.length === 0) {
      finish("No image captured.");
      return;
    }

    const file = input.files[0];
    const blobUrl = URL.createObjectURL(file);
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";

    browserCamera.value = {
      url: blobUrl,
      fileName: file.name || `capture-${Date.now()}.${ext}`,
      mimeType: file.type || "image/jpeg",
      byteSize: file.size,
    };
    finish();
  };

  input.click();
}

async function handleImages(): Promise<void> {
  galleryLoading.value = true;
  galleryError.value = null;

  try {
    const res = await sdk.device.gallery({
      reason: "To select images",
      multiple: true,
    });
    switch (res.status) {
      case "granted": {
        const galleryData = res.data;
        gallery.value = Array.isArray(galleryData)
          ? galleryData
          : (galleryData?.images ?? null);
        break;
      }
      case "denied":
        galleryError.value = "Image upload cancelled.";
        break;
      case "permanentlyDenied":
        galleryError.value =
          "Please enable gallery permission from device settings.";
        break;
      case "restricted":
        galleryError.value = "Gallery access is restricted on this device.";
        break;
    }
  } catch (error) {
    galleryError.value =
      error instanceof Error ? error.message : "Failed to open gallery.";
  } finally {
    galleryLoading.value = false;
  }
}

function handleImageUploadByWebOnly(): void {
  webImagesLoading.value = true;
  webImagesError.value = null;

  const input = document.createElement("input");
  input.type = "file";
  input.multiple = true;
  input.accept = "image/*";

  let cancelled = true;

  const finish = (err?: string) => {
    if (err) webImagesError.value = err;
    webImagesLoading.value = false;
    window.removeEventListener("focus", onWindowFocus);
  };

  const onWindowFocus = () => {
    setTimeout(() => {
      if (cancelled) finish("No files selected.");
    }, 300);
  };

  window.addEventListener("focus", onWindowFocus);

  input.onchange = () => {
    cancelled = false;
    window.removeEventListener("focus", onWindowFocus);

    if (!input.files || input.files.length === 0) {
      finish("No files selected.");
      return;
    }

    const files: SdkFileModule[] = Array.from(input.files).map((file) => {
      const blobUrl = URL.createObjectURL(file);
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      return {
        url: blobUrl,
        previewUrl: blobUrl,
        fileName: file.name,
        mimeType: file.type || "image/jpeg",
        extension: ext,
        byteSize: file.size,
      };
    });

    webImages.value = files;
    finish();
  };

  input.click();
}

async function handleFileUpload(): Promise<void> {
  documentsLoading.value = true;
  documentsError.value = null;

  try {
    const res = await sdk.device.files({
      reason: "To select documents",
      multiple: true,
    });

    switch (res.status) {
      case "granted": {
        const filesData = res.data;
        documents.value = Array.isArray(filesData)
          ? filesData
          : (filesData?.files ?? null);
        break;
      }
      case "denied":
        documentsError.value = "File access denied.";
        break;
      case "permanentlyDenied":
        documentsError.value = "Please enable file access from device settings.";
        break;
      case "restricted":
        documentsError.value = "File access is restricted on this device.";
        break;
    }
  } catch (error) {
    documentsError.value =
      error instanceof Error ? error.message : "Failed to open file picker.";
  } finally {
    documentsLoading.value = false;
  }
}

function handleFileUploadByWeb(): void {
  webDocumentsLoading.value = true;
  webDocumentsError.value = null;

  const input = document.createElement("input");
  input.type = "file";
  input.multiple = true;

  let cancelled = true;

  const finish = (err?: string) => {
    if (err) webDocumentsError.value = err;
    webDocumentsLoading.value = false;
    window.removeEventListener("focus", onWindowFocus);
  };

  const onWindowFocus = () => {
    setTimeout(() => {
      if (cancelled) finish("No files selected.");
    }, 300);
  };

  window.addEventListener("focus", onWindowFocus);

  input.onchange = () => {
    cancelled = false;
    window.removeEventListener("focus", onWindowFocus);

    if (!input.files || input.files.length === 0) {
      finish("No files selected.");
      return;
    }

    const files: SdkFileModule[] = Array.from(input.files).map((file) => {
      const blobUrl = URL.createObjectURL(file);
      const ext = file.name.split(".").pop()?.toLowerCase() || "";
      return {
        url: blobUrl,
        previewUrl: file.type?.startsWith("image/") ? blobUrl : undefined,
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        extension: ext,
        byteSize: file.size,
      };
    });

    webDocuments.value = files;
    finish();
  };

  input.click();
}

async function handleDownloadImage(): Promise<void> {
  imageLoading.value = true;
  imageError.value = null;
  imageDownload.value = null;
  try {
    const res = await sdk.device.download({
      url: "https://picsum.photos/1200/800",
      fileName: "sample-image.jpg",
      mimeType: "image/jpeg",
      reason: "To download the selected image",
    });
    switch (res.status) {
      case "granted":
        imageDownload.value = res.data ?? null;
        break;
      case "denied":
        imageError.value = "Download permission denied.";
        break;
      case "permanentlyDenied":
        imageError.value =
          "Please enable download permission from device settings.";
        break;
      case "restricted":
        imageError.value = "Download is restricted on this device.";
        break;
    }
  } catch (error) {
    imageError.value =
      error instanceof Error ? error.message : "Failed to download file.";
  } finally {
    imageLoading.value = false;
  }
}

async function handleDownloadImageWeb(): Promise<void> {
  imageLoadingWeb.value = true;
  imageErrorWeb.value = null;
  imageDownloadWeb.value = false;

  try {
    const response = await fetch("https://picsum.photos/1200/800");

    if (!response.ok) {
      throw new Error("Failed to fetch image.");
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "sample-image.jpg";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);

    imageDownloadWeb.value = true;
  } catch (error) {
    imageErrorWeb.value =
      error instanceof Error ? error.message : "Failed to download image.";
  } finally {
    imageLoadingWeb.value = false;
  }
}

async function handleDownloadFile(): Promise<void> {
  fileLoading.value = true;
  fileError.value = null;
  fileDownload.value = null;
  try {
    const res = await sdk.device.download({
      url: "https://pdfobject.com/pdf/sample.pdf",
      fileName: "sample.pdf",
      mimeType: "application/pdf",
      reason: "To download the selected file",
    });
    switch (res.status) {
      case "granted":
        fileDownload.value = res.data ?? null;
        break;
      case "denied":
        fileError.value = "Download permission denied.";
        break;
      case "permanentlyDenied":
        fileError.value =
          "Please enable download permission from device settings.";
        break;
      case "restricted":
        fileError.value = "Download is restricted on this device.";
        break;
    }
  } catch (error) {
    fileError.value =
      error instanceof Error ? error.message : "Failed to download file.";
  } finally {
    fileLoading.value = false;
  }
}

async function handleDownloadFileWeb(): Promise<void> {
  fileLoadingWeb.value = true;
  fileErrorWeb.value = null;
  fileDownloadWeb.value = false;

  try {
    const response = await fetch("https://pdfobject.com/pdf/sample.pdf");

    if (!response.ok) {
      throw new Error("Failed to fetch file.");
    }

    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "sample.pdf";

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);

    fileDownloadWeb.value = true;
  } catch (error) {
    fileErrorWeb.value =
      error instanceof Error ? error.message : "Failed to download file.";
  } finally {
    fileLoadingWeb.value = false;
  }
}

async function handleOpenContactPicker(): Promise<void> {
  contactLoading.value = true;
  contactError.value = null;
  contact.value = null;
  try {
    const res = await sdk.device.contact({
      reason: "To select a contact",
    });
    switch (res.status) {
      case "granted":
        contact.value = res.data ?? null;
        break;
      case "denied":
        contactError.value = "Contact access denied.";
        break;
      case "permanentlyDenied":
        contactError.value = "Please enable contact access from device settings.";
        break;
      case "restricted":
        contactError.value = "Contact access is restricted on this device.";
        break;
    }
  } catch (error) {
    contactError.value =
      error instanceof Error ? error.message : "Failed to open contact picker.";
  } finally {
    contactLoading.value = false;
  }
}

async function handleOpenWebContactPicker(): Promise<void> {
  webContactLoading.value = true;
  webContactError.value = null;
  webContact.value = null;

  try {
    const nav = navigator as Navigator & {
      contacts?: {
        select: (
          properties: string[],
          options?: { multiple?: boolean },
        ) => Promise<Array<{ name?: string[]; tel?: string[] }>>;
      };
    };

    if (!nav.contacts || !("ContactsManager" in window)) {
      throw new Error("Contact Picker API is not supported.");
    }

    const selected = await nav.contacts.select(["name", "tel"], {
      multiple: false,
    });

    if (selected.length === 0) {
      return;
    }

    const number = selected[0].tel?.find((t) => t.trim())?.trim();

    if (!number) {
      throw new Error("The selected contact has no phone number.");
    }

    webContact.value = {
      contactName: selected[0].name?.find((n) => n.trim())?.trim(),
      number,
    };
  } catch (error) {
    webContactError.value =
      error instanceof Error ? error.message : "Failed to open contact picker.";
  } finally {
    webContactLoading.value = false;
  }
}

async function handleAuthenticateBiometric(): Promise<void> {
  biometricLoading.value = true;
  biometricError.value = null;
  biometric.value = null;
  try {
    const res = await sdk.device.biometric({
      reason: "To verify your identity",
    });
    if (!res.data?.success) {
      biometricError.value = res.error || "Biometric authentication failed.";
    }
    biometric.value = res.data || null;
  } catch (error) {
    biometricError.value =
      error instanceof Error ? error.message : "Biometric authentication failed.";
  } finally {
    biometricLoading.value = false;
  }
}

async function handleAuthenticateBiometricWeb(): Promise<void> {
  webBiometricLoading.value = true;
  webBiometricError.value = null;
  webBiometric.value = null;
  try {
    if (!window.PublicKeyCredential) {
      webBiometricError.value = "WebAuthn is not supported by this browser.";
      return;
    }
    const res = await sdk.device.biometric({
      reason: "To verify your identity",
    });
    if (!res.data?.success) {
      webBiometricError.value = res.error || "Biometric authentication failed.";
    }
    webBiometric.value = res.data || null;
  } catch (error) {
    webBiometricError.value =
      error instanceof Error ? error.message : "Biometric authentication failed.";
  } finally {
    webBiometricLoading.value = false;
  }
}

function handleSidebarOpen(): void {
  sidebarOpen.value = !sidebarOpen.value;
}

const routeProps = computed(() => {
  switch (route.path) {
    case "/test-api":
      return {
        error: error.value,
        license: license.value,
        loading: loading.value,
        loadUser: loadUser.value,
        onFetchLicense: handleHttpGet,
        onFetchUser: handleFetchUser,
        userData: userData.value,
        userError: userError.value,
      };
    case "/chat":
      return {
        navLoading: navLoading.value,
        navResult: navResult.value,
        onNavigate: handleNavigate,
      };
    case "/location":
      return {
        browserError: browserError.value,
        browserLocation: browserLocation.value,
        loadBrowserLocation: loadBrowserLocation.value,
        loadLocation: loadLocation.value,
        location: location.value,
        onViewBrowserLocation: handleViewBrowserLocation,
        onViewSdkLocation: handleViewSdkLocation,
        sdkError: error.value,
      };
    case "/camera":
      return {
        browserCamera: browserCamera.value,
        browserCameraError: browserCameraError.value,
        browserCameraLoading: browserCameraLoading.value,
        cameraError: cameraError.value,
        cameraResponse: cameraResponse.value,
        loadCamera: loadCamera.value,
        onOpenBrowserCamera: handleOpenBrowserCamera,
        onOpenCamera: handleOpenCamera,
      };
    case "/gallery":
      return {
        gallery: gallery.value,
        galleryError: galleryError.value,
        galleryLoading: galleryLoading.value,
        onOpenGallery: handleImages,
        onUploadWebImages: handleImageUploadByWebOnly,
        webImages: webImages.value,
        webImagesError: webImagesError.value,
        webImagesLoading: webImagesLoading.value,
      };
    case "/files":
      return {
        documents: documents.value,
        documentsError: documentsError.value,
        documentsLoading: documentsLoading.value,
        onOpenFilePicker: handleFileUpload,
        onUploadWebFiles: handleFileUploadByWeb,
        webDocuments: webDocuments.value,
        webDocumentsError: webDocumentsError.value,
        webDocumentsLoading: webDocumentsLoading.value,
      };
    case "/download":
      return {
        fileDownload: fileDownload.value,
        fileDownloadWeb: fileDownloadWeb.value,
        fileError: fileError.value,
        fileErrorWeb: fileErrorWeb.value,
        fileLoading: fileLoading.value,
        fileLoadingWeb: fileLoadingWeb.value,
        imageDownload: imageDownload.value,
        imageDownloadWeb: imageDownloadWeb.value,
        imageError: imageError.value,
        imageErrorWeb: imageErrorWeb.value,
        imageLoading: imageLoading.value,
        imageLoadingWeb: imageLoadingWeb.value,
        onDownloadFile: handleDownloadFile,
        onDownloadFileWeb: handleDownloadFileWeb,
        onDownloadImage: handleDownloadImage,
        onDownloadImageWeb: handleDownloadImageWeb,
      };
    case "/contact":
      return {
        contact: contact.value,
        contactError: contactError.value,
        contactLoading: contactLoading.value,
        onOpenContactPicker: handleOpenContactPicker,
        onOpenWebContactPicker: handleOpenWebContactPicker,
        webContact: webContact.value,
        webContactError: webContactError.value,
        webContactLoading: webContactLoading.value,
      };
    case "/biometric":
      return {
        biometric: biometric.value,
        biometricError: biometricError.value,
        biometricLoading: biometricLoading.value,
        onAuthenticate: handleAuthenticateBiometric,
        onAuthenticateWeb: handleAuthenticateBiometricWeb,
        webBiometric: webBiometric.value,
        webBiometricError: webBiometricError.value,
        webBiometricLoading: webBiometricLoading.value,
      };
    default:
      return {};
  }
});
</script>

<template>
  <div
    :class="`flex min-h-screen relative transition-colors duration-300 ${
      theme.mode === 'dark'
        ? 'bg-linear-to-br from-slate-900 to-slate-800'
        : 'bg-linear-to-br from-slate-50 to-slate-100'
    }`"
  >
    <Sidebar
      :open="sidebarOpen"
      :user-name="userName"
      @toggle="handleSidebarOpen"
    />

    <main class="flex-1 overflow-y-auto min-w-0">
      <div class="sticky top-0 z-30 h-0">
        <button
          class="hidden md:flex absolute top-3 w-8 h-8 rounded-xl items-center justify-center transition-all duration-300 shadow-lg bg-white/90 backdrop-blur-sm border border-slate-200/80 text-slate-500 hover:text-slate-700 hover:bg-white hover:shadow-xl active:scale-95"
          type="button"
          :style="{ left: sidebarOpen ? 'calc(2rem - 16px)' : '12px' }"
          :title="sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'"
          @click="handleSidebarOpen"
        >
          <ChevronLeft
            :class="`transition-transform duration-300 ${sidebarOpen ? '' : 'rotate-180'}`"
            :size="15"
          />
        </button>

        <button
          :class="`md:hidden absolute top-3 left-3 w-9 h-9 rounded-xl items-center justify-center shadow-lg bg-white/90 backdrop-blur-sm border border-slate-200/80 text-slate-500 hover:text-slate-700 hover:bg-white transition-all duration-200 ${sidebarOpen ? 'hidden' : 'flex'}`"
          type="button"
          title="Open sidebar"
          @click="handleSidebarOpen"
        >
          <Menu :size="18" />
        </button>
      </div>

      <div class="pt-2">
        <RouterView v-slot="{ Component }">
          <component :is="Component" v-bind="routeProps" />
        </RouterView>
      </div>
    </main>
  </div>
</template>
