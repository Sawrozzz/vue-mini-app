import {
  FileArchive,
  FileCode,
  FileImage,
  FileSpreadsheet,
  FileText,
  Film,
} from "lucide-vue-next";
import type { Component } from "vue";

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function getFileIcon(ext: string): Component {
  const imageExts = ["jpg", "jpeg", "png", "gif", "webp", "svg", "bmp", "ico"];
  const videoExts = ["mp4", "webm", "avi", "mov", "mkv", "flv"];
  const archiveExts = ["zip", "rar", "7z", "tar", "gz", "bz2"];
  const codeExts = ["js", "ts", "jsx", "tsx", "json", "html", "css", "py", "java", "cpp", "c", "go", "rs"];

  if (imageExts.includes(ext)) return FileImage;
  if (videoExts.includes(ext)) return Film;
  if (archiveExts.includes(ext)) return FileArchive;
  if (codeExts.includes(ext)) return FileCode;
  if (ext === "pdf" || ext === "doc" || ext === "docx" || ext === "xls" || ext === "xlsx") return FileSpreadsheet;
  return FileText;
}
