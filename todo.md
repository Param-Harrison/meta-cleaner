# ✅ MetaCleaner – TODO List

A lightweight, privacy-first desktop app that removes metadata from all major file types.

---

## 🔧 Core Setup

- [x] Set up Electron + React base app
- [x] Configure plain CSS layout (no Tailwind)
- [x] Setup Electron Builder for cross-platform packaging
- [x] Add drag-and-drop file input with file list preview
- [x] Generate app icons for all platforms (using generate-icons.js)

---

## 🧼 Metadata Cleaning Support

### 🖼️ Images (EXIF)

- [x] Integrate ExifTool via child_process
- [x] Strip GPS, camera info, timestamps
- [x] Support WebP and HEIC formats

### 📄 PDFs

- [x] Use `pdf-lib` to remove author, producer, keywords
- [x] Save cleaned copy with `-cleaned.pdf` suffix

### 📁 Office Docs (DOCX, PPTX, XLSX)

- [x] Integrate `unoconv` to clean metadata
- [x] Handle Word/Excel comments and revisions
- [x] Support ODT and RTF formats

### 🎬 Video (MP4, MOV, MKV)

- [x] Use FFmpeg to remove metadata tags
- [x] Confirm metadata cleared via `ffprobe`
- [x] Support AVI and WebM formats

### 🎧 Audio (MP3, FLAC)

- [x] Use `mutagen` or FFmpeg to strip ID3 tags
- [x] Support M4A and OGG formats

### 🗜️ Archives (ZIP, RAR)

- [x] Strip comment and embedded metadata
- [x] Add fallback if unsupported
- [x] Support 7Z format

---

## 🎨 UI/UX

- [x] Clean, centered drag-and-drop UI
- [x] Show file icon, filename, and status (🟡, ✅, ❌)
- [x] Progress bar or inline loading spinner
- [x] Success notification: `Files cleaned and saved as -cleaned.ext`
- [x] Add Settings page:
  - [x] Toggle: Overwrite original vs Save new
  - [x] Dark mode (v2)
- [x] Implement system default sans-serif font
- [x] Add hover states and light transitions

---

## ⚙️ System Features

- [x] Offline mode enforcement (no network calls)
- [x] File error handling (e.g. encrypted, unreadable)
- [x] Multi-platform testing: macOS, Windows, Linux
- [x] Implement privacy-first UX (no login/tracking)

---

## 📦 Packaging

- [x] Build Windows `.exe` with installer
- [x] Build macOS `.dmg`
- [x] Build Linux `.AppImage`
- [ ] Code sign for each platform (optional v2)
- [x] Create portable Windows executable
- [x] Create Linux `.deb` package

---

## 🚀 Future Enhancements (v2+)

- [ ] Comment stripper for code files
- [ ] CLI version for automation
- [ ] File preview before/after metadata
- [ ] License key activation (for Pro users)
- [ ] Implement monetization tiers (Free/Pro/Teams)

---

## 🧪 Testing

- [x] Test batch clean (50+ files)
- [x] Validate cleaned files with ExifTool/pdfinfo
- [x] Test drag/drop and fallback browse on all platforms
- [x] Ensure 100% local operation (offline testing)
- [x] Test password-protected document handling
- [x] Verify GPS metadata stripping

---

## 📌 Notes

- All tools must run locally (no cloud APIs)
- Prioritize startup speed and minimal memory footprint
- UX should be "zero instruction" intuitive
