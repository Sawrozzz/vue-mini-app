import { fileURLToPath, URL } from "node:url";

import { defineConfig, type Plugin } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";

// function addFrameworkToManifest(frameworkName: string): Plugin {
//   return {
//     name: "framework",
//     // writeBundle runs right after Vite writes all dist files to disk
//     async writeBundle(options) {
//       const outDir = options.dir || "dist";
//       // Vite 5+ defaults manifest to dist/manifest.json or dist/.vite/manifest.json
//       const possibleManifestPaths = [
//         path.resolve(outDir, "manifest.json"),
//         path.resolve(outDir, ".vite/manifest.json"),
//       ];

//       const manifestPath = possibleManifestPaths.find((p) => fs.existsSync(p));

//       if (manifestPath) {
//         const manifestContent = JSON.parse(
//           fs.readFileSync(manifestPath, "utf-8"),
//         );

//         // Loop through all chunks in the manifest and inject the field
//         Object.keys(manifestContent).forEach((key) => {
//           manifestContent[key].framework = frameworkName;
//         });

//         // Save updated manifest.json back to disk
//         fs.writeFileSync(
//           manifestPath,
//           JSON.stringify(manifestContent, null, 2),
//         );
//       }
//     },
//   };
// }

const pkgPath = path.resolve(process.cwd(), "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));

function createCustomManifest(): Plugin {
  return {
    name: "custom-manifest",
    async writeBundle(options) {
      const outDir = options.dir || "dist";

      const possibleManifestPaths = [
        path.resolve(outDir, "manifest.json"),
        path.resolve(outDir, ".vite/manifest.json"),
      ];

      const originalManifestPath = possibleManifestPaths.find((p) =>
        fs.existsSync(p),
      );

      if (!originalManifestPath) return;

      const viteManifest = JSON.parse(
        fs.readFileSync(originalManifestPath, "utf-8"),
      );

      const entryKey = Object.keys(viteManifest).find(
        (key) => viteManifest[key].isEntry,
      );

      const entryItem = entryKey ? viteManifest[entryKey] : null;

      const entryFile = entryItem?.file || "";
      const styles = entryItem?.css || [];

      const getAllFiles = (dirPath: string, arrayOfFiles: string[] = []) => {
        const files = fs.readdirSync(dirPath);

        files.forEach((file) => {
          const fullPath = path.join(dirPath, file);
          if (fs.statSync(fullPath).isDirectory()) {
            arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
          } else {
            // Get path relative to outDir
            const relativePath = path
              .relative(outDir, fullPath)
              .replace(/\\/g, "/"); // Normalize Windows path slashes

            // Exclude manifest file itself from files array
            if (!relativePath.endsWith("manifest.json")) {
              arrayOfFiles.push(relativePath);
            }
          }
        });

        return arrayOfFiles;
      };

      const allFiles = getAllFiles(outDir);

      const customManifest = {
        schemaVersion: "1",
        framework: "veu",
        application: {
          id: pkg.name || "mini-veu-app",
          name: pkg.name || "veu-app",
          version: pkg.version || "1.2.3",
          type: "mini-app",
        },
        platform: {
          runtime: "^1.0.0",
          sdk: "^2.0.0",
        },
        bundle: {
          entry: entryFile,
          styles: styles,
          files: allFiles,
        },
      };

      const finalManifestPath = path.resolve(outDir, "manifest.json");

      if (
        originalManifestPath.includes(".vite") &&
        fs.existsSync(originalManifestPath)
      ) {
        fs.unlinkSync(originalManifestPath);
      }

      fs.writeFileSync(
        finalManifestPath,
        JSON.stringify(customManifest, null, 2),
      );
    },
  };
}



// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss(), createCustomManifest()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    target: "chrome89",
    manifest: "manifest.json",
    outDir: "dist",
    cssCodeSplit: true,
    lib: {
      entry: "./src/main.ts",
      name: "VueMiniApp",
      formats: ["es"],
      fileName: () => "[name][hash].js",
    },
    rollupOptions: {
      output: {
        codeSplitting:true,
        format: "es",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
  server: {
    host: "0.0.0.0",
    cors: true,
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
  },
});
