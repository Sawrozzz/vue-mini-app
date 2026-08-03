<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { Menu, ChevronLeft } from "lucide-vue-next";
import type {
  DriverLicense,
  TabId,
  User,
  SdkDeviceDownloadResult,
} from "../../types";
import { usePlatformSDK } from "../../composables/usePlatformSDK";
import { useAppearance } from "../../composables/useAppearance";
import Sidebar from "../Sidebar.vue";
import TabHome from "../TabHome.vue";
import TabTestApi from "../TabTestApi.vue";
import TabChat from "../TabChat.vue";
import TabLocation from "../TabLocation.vue";
import TabCamera from "../TabCamera.vue";
import TabGallery from "../TabGallery.vue";
import TabFiles from "../TabFiles.vue";
import TabDownload from "../TabDownload.vue";
import TabContacts from "../TabContacts.vue";
import TabBiometric from "../TabBiometric.vue";

const props = defineProps<{ initialPath?: string }>();

const { sdk, user } = usePlatformSDK();
const { theme } = useAppearance();

const activeTab = ref<TabId>((props.initialPath as TabId) || "home");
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
const imageDownloadWeb = ref(false);
const imageLoadingWeb = ref(false);
const imageErrorWeb = ref<string | null>(null);
const fileDownload = ref<SdkDeviceDownloadResult | null>(null);
const fileLoading = ref(false);
const fileError = ref<string | null>(null);
const fileDownloadWeb = ref(false);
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

const userName = () => user.value?.name ?? user.value?.fullName ?? "Guest";

function handleTabChange(tab: TabId) {
  activeTab.value = tab;
  window.location.hash = tab;
}

async function handleHttpGet() {
  loading.value = true;
  try {
    const res = await sdk.value!.http.post<{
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

async function handleNavigate() {
  navLoading.value = true;
  navResult.value = "";
  try {
    const payload = {
      purpose: "Want to chat with AI",
      sourceApp: "mini-revenue-app",
      timestamp: Date.now().toString(),
    };
    await sdk.value!.navigation.navigate({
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

async function handleViewSdkLocation() {
  loadLocation.value = true;
  error.value = "";
  location.value = null;

  try {
    const res = await sdk.value!.device.location({
      reason: "To view your current location",
    });

    switch (res.status) {
      case "granted":
        location.value = res?.data ?? null;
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

function handleViewBrowserLocation() {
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

async function handleFetchUser() {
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

async function handleOpenCamera() {
  loadCamera.value = true;
  cameraResponse.value = null;
  cameraError.value = null;
  try {
    const res = await sdk.value!.device.camera({
      reason: "To capture a photo for verification",
    });
    switch (res.status) {
      case "granted":
        cameraResponse.value = res.data!;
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
  } catch (err) {
    cameraError.value =
      err instanceof Error ? err.message : "Failed to open camera.";
  } finally {
    loadCamera.value = false;
  }
}

function handleOpenBrowserCamera() {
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

    const file = input.files[0]!;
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

async function handleImages() {
  galleryLoading.value = true;
  galleryError.value = null;

  try {
    const res = await sdk.value!.device.gallery({
      reason: "To select images",
      multiple: true,
    });
    switch (res.status) {
      case "granted":
        gallery.value = res.data!.images ?? (res.data as unknown as SdkFileModule[]);
        break;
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
  } catch (err) {
    galleryError.value =
      err instanceof Error ? err.message : "Failed to open gallery.";
  } finally {
    galleryLoading.value = false;
  }
}

function handleImageUploadByWebOnly() {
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

async function handleFileUpload() {
  documentsLoading.value = true;
  documentsError.value = null;

  try {
    const res = await sdk.value!.device.files({
      reason: "To select documents",
      multiple: true,
    });

    switch (res.status) {
      case "granted":
        documents.value = res.data!.files ?? (res.data as unknown as SdkFileModule[]);
        break;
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
  } catch (err) {
    documentsError.value =
      err instanceof Error ? err.message : "Failed to open file picker.";
  } finally {
    documentsLoading.value = false;
  }
}

function handleFileUploadByWeb() {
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

async function handleDownloadImage() {
  imageLoading.value = true;
  imageError.value = null;
  imageDownload.value = null;
  try {
    const res = await sdk.value!.device.download({
      url: "https://picsum.photos/1200/800",
      fileName: "sample-image.jpg",
      mimeType: "image/jpeg",
      reason: "To download the selected image",
    });
    switch (res.status) {
      case "granted":
        imageDownload.value = res.data!;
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
  } catch (err) {
    imageError.value =
      err instanceof Error ? err.message : "Failed to download file.";
  } finally {
    imageLoading.value = false;
  }
}

async function handleDownloadImageWeb() {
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
  } catch (err) {
    imageErrorWeb.value =
      err instanceof Error ? err.message : "Failed to download image.";
  } finally {
    imageLoadingWeb.value = false;
  }
}

async function handleDownloadFile() {
  fileLoading.value = true;
  fileError.value = null;
  fileDownload.value = null;
  try {
    const res = await sdk.value!.device.download({
      url: "https://pdfobject.com/pdf/sample.pdf",
      fileName: "sample.pdf",
      mimeType: "application/pdf",
      reason: "To download the selected file",
    });
    switch (res.status) {
      case "granted":
        fileDownload.value = res.data!;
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
  } catch (err) {
    fileError.value =
      err instanceof Error ? err.message : "Failed to download file.";
  } finally {
    fileLoading.value = false;
  }
}

async function handleDownloadFileWeb() {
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
  } catch (err) {
    fileErrorWeb.value =
      err instanceof Error ? err.message : "Failed to download file.";
  } finally {
    fileLoadingWeb.value = false;
  }
}

async function handleOpenContactPicker() {
  contactLoading.value = true;
  contactError.value = null;
  contact.value = null;
  try {
    const res = await sdk.value!.device.contact({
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
        contactError.value =
          "Please enable contact access from device settings.";
        break;
      case "restricted":
        contactError.value = "Contact access is restricted on this device.";
        break;
    }
  } catch (err) {
    contactError.value =
      err instanceof Error ? err.message : "Failed to open contact picker.";
  } finally {
    contactLoading.value = false;
  }
}

async function handleOpenWebContactPicker() {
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

    const number = selected[0]!.tel?.find((t) => t.trim())?.trim();

    if (!number) {
      throw new Error("The selected contact has no phone number.");
    }

    webContact.value = {
      contactName: selected[0]!.name?.find((n) => n.trim())?.trim(),
      number,
    };
  } catch (err) {
    webContactError.value =
      err instanceof Error ? err.message : "Failed to open contact picker.";
  } finally {
    webContactLoading.value = false;
  }
}

async function handleAuthenticateBiometric() {
  biometricLoading.value = true;
  biometricError.value = null;
  biometric.value = null;
  try {
    const res = await sdk.value!.device.biometric({
      reason: "To verify your identity",
    });
    if (!res.data?.success) {
      biometricError.value = res.error || "Biometric authentication failed.";
    }
    biometric.value = res.data || null;
  } catch (err) {
    biometricError.value =
      err instanceof Error ? err.message : "Biometric authentication failed.";
  } finally {
    biometricLoading.value = false;
  }
}

async function handleAuthenticateBiometricWeb() {
  webBiometricLoading.value = true;
  webBiometricError.value = null;
  webBiometric.value = null;
  try {
    if (!window.PublicKeyCredential) {
      webBiometricError.value = "WebAuthn is not supported by this browser.";
      return;
    }
    const res = await sdk.value!.device.biometric({
      reason: "To verify your identity",
    });
    if (!res.data?.success) {
      webBiometricError.value = res.error || "Biometric authentication failed.";
    }
    webBiometric.value = res.data || null;
  } catch (err) {
    webBiometricError.value =
      err instanceof Error ? err.message : "Biometric authentication failed.";
  } finally {
    webBiometricLoading.value = false;
  }
}

function onHashChange() {
  const hash = window.location.hash.slice(1) as TabId;
  if (hash && hash !== activeTab.value) activeTab.value = hash;
}

onMounted(() => window.addEventListener("hashchange", onHashChange));
onBeforeUnmount(() => window.removeEventListener("hashchange", onHashChange));
</script>

<template>
  <div
    :class="[
      'relative flex min-h-screen transition-colors duration-300',
      theme.mode === 'dark' ? 'bg-ink-900' : 'bg-canvas',
    ]"
  >
    <Sidebar
      :active-tab="activeTab"
      :user-name="userName()"
      :open="sidebarOpen"
      @tab-change="handleTabChange"
      @toggle="sidebarOpen = !sidebarOpen"
    />

    <main class="flex-1 overflow-y-auto min-w-0">
      <div class="sticky top-0 z-30 h-0">
        <button
          class="absolute top-4 hidden h-7 w-7 items-center justify-center rounded-md border border-line bg-white text-ink-400 transition-colors duration-200 hover:text-ink-700 md:flex"
          :style="{ left: sidebarOpen ? 'calc(2rem - 14px)' : '12px' }"
          :title="sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'"
          @click="sidebarOpen = !sidebarOpen"
        >
          <ChevronLeft
            :size="14"
            :class="[
              'transition-transform duration-300',
              sidebarOpen ? '' : 'rotate-180',
            ]"
          />
        </button>

        <button
          :class="[
            'absolute left-4 top-4 h-8 w-8 items-center justify-center rounded-md border border-line bg-white text-ink-500 transition-colors duration-200 hover:text-ink-800 md:hidden',
            sidebarOpen ? 'hidden' : 'flex',
          ]"
          title="Open sidebar"
          @click="sidebarOpen = true"
        >
          <Menu :size="18" />
        </button>
      </div>

      <div class="pt-2">
        <TabHome
          v-if="activeTab === 'home'"
          @navigate="(tab: TabId) => (activeTab = tab)"
        />
        <TabTestApi
          v-else-if="activeTab === 'test-api'"
          :license="license"
          :loading="loading"
          :error="error"
          :user-data="userData"
          :load-user="loadUser"
          :user-error="userError"
          @fetch-license="handleHttpGet"
          @fetch-user="handleFetchUser"
        />
        <TabChat
          v-else-if="activeTab === 'chat'"
          :nav-loading="navLoading"
          :nav-result="navResult"
          @navigate="handleNavigate"
        />
        <TabLocation
          v-else-if="activeTab === 'location'"
          :load-location="loadLocation"
          :location="location"
          :sdk-error="error"
          :load-browser-location="loadBrowserLocation"
          :browser-location="browserLocation"
          :browser-error="browserError"
          @view-sdk-location="handleViewSdkLocation"
          @view-browser-location="handleViewBrowserLocation"
        />
        <TabCamera
          v-else-if="activeTab === 'camera'"
          :load-camera="loadCamera"
          :camera-response="cameraResponse"
          :camera-error="cameraError"
          :browser-camera="browserCamera"
          :browser-camera-loading="browserCameraLoading"
          :browser-camera-error="browserCameraError"
          @open-camera="handleOpenCamera"
          @open-browser-camera="handleOpenBrowserCamera"
        />
        <TabGallery
          v-else-if="activeTab === 'gallery'"
          :gallery="gallery"
          :gallery-loading="galleryLoading"
          :gallery-error="galleryError"
          :web-images="webImages"
          :web-images-loading="webImagesLoading"
          :web-images-error="webImagesError"
          @open-gallery="handleImages"
          @upload-web-images="handleImageUploadByWebOnly"
        />
        <TabFiles
          v-else-if="activeTab === 'files'"
          :documents="documents"
          :documents-loading="documentsLoading"
          :documents-error="documentsError"
          :web-documents="webDocuments"
          :web-documents-loading="webDocumentsLoading"
          :web-documents-error="webDocumentsError"
          @open-file-picker="handleFileUpload"
          @upload-web-files="handleFileUploadByWeb"
        />
        <TabDownload
          v-else-if="activeTab === 'download'"
          :image-download="imageDownload"
          :image-loading="imageLoading"
          :image-error="imageError"
          :image-download-web="imageDownloadWeb"
          :image-loading-web="imageLoadingWeb"
          :image-error-web="imageErrorWeb"
          :file-download="fileDownload"
          :file-loading="fileLoading"
          :file-error="fileError"
          :file-download-web="fileDownloadWeb"
          :file-loading-web="fileLoadingWeb"
          :file-error-web="fileErrorWeb"
          @download-image="handleDownloadImage"
          @download-image-web="handleDownloadImageWeb"
          @download-file="handleDownloadFile"
          @download-file-web="handleDownloadFileWeb"
        />
        <TabContacts
          v-else-if="activeTab === 'contact'"
          :contact="contact"
          :contact-loading="contactLoading"
          :contact-error="contactError"
          :web-contact="webContact"
          :web-contact-loading="webContactLoading"
          :web-contact-error="webContactError"
          @open-contact-picker="handleOpenContactPicker"
          @open-web-contact-picker="handleOpenWebContactPicker"
        />
        <TabBiometric
          v-else-if="activeTab === 'biometric'"
          :biometric="biometric"
          :biometric-loading="biometricLoading"
          :biometric-error="biometricError"
          :web-biometric="webBiometric"
          :web-biometric-loading="webBiometricLoading"
          :web-biometric-error="webBiometricError"
          @authenticate="handleAuthenticateBiometric"
          @authenticate-web="handleAuthenticateBiometricWeb"
        />
      </div>
    </main>
  </div>
</template>
