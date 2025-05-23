# ✅ MetaCleaner – TODO List

A lightweight, privacy-first desktop app that removes metadata from all major file types.

---

## 🔧 Core Setup

- [ ] Set up Electron + React base app
- [ ] Configure plain CSS layout (no Tailwind)
- [ ] Setup Electron Builder for cross-platform packaging
- [ ] Add drag-and-drop file input with file list preview

---

## 🧼 Metadata Cleaning Support

### 🖼️ Images (EXIF)

- [ ] Integrate ExifTool via child_process
- [ ] Strip GPS, camera info, timestamps

### 📄 PDFs

- [ ] Use `pdf-lib` to remove author, producer, keywords
- [ ] Save cleaned copy with `-cleaned.pdf` suffix

### 📁 Office Docs (DOCX, PPTX, XLSX)

- [ ] Integrate `unoconv` to clean metadata
- [ ] Handle Word/Excel comments and revisions

### 🎬 Video (MP4, MOV, MKV)

- [ ] Use FFmpeg to remove metadata tags
- [ ] Confirm metadata cleared via `ffprobe`

### 🎧 Audio (MP3, FLAC)

- [ ] Use `mutagen` or FFmpeg to strip ID3 tags

### 🗜️ Archives (ZIP, RAR)

- [ ] Strip comment and embedded metadata
- [ ] Add fallback if unsupported

---

## 🎨 UI/UX

- [ ] Clean, centered drag-and-drop UI
- [ ] Show file icon, filename, and status (🟡, ✅, ❌)
- [ ] Progress bar or inline loading spinner
- [ ] Success notification: `Files cleaned and saved as -cleaned.ext`
- [ ] Add Settings page:
  - [ ] Toggle: Overwrite original vs Save new
  - [ ] Dark mode (v2)

---

## ⚙️ System Features

- [ ] Offline mode enforcement (no network calls)
- [ ] File error handling (e.g. encrypted, unreadable)
- [ ] Multi-platform testing: macOS, Windows, Linux

---

## 📦 Packaging

- [ ] Build Windows `.exe` with installer
- [ ] Build macOS `.dmg`
- [ ] Build Linux `.AppImage`
- [ ] Code sign for each platform (optional v2)

---

## 🚀 Future Enhancements (v2+)

- [ ] Comment stripper for code files
- [ ] CLI version for automation
- [ ] File preview before/after metadata
- [ ] License key activation (for Pro users)

---

## 🧪 Testing

- [ ] Test batch clean (50+ files)
- [ ] Validate cleaned files with ExifTool/pdfinfo
- [ ] Test drag/drop and fallback browse on all platforms
- [ ] Ensure 100% local operation (offline testing)

---

## 📌 Notes

- All tools must run locally (no cloud APIs)
- Prioritize startup speed and minimal memory footprint
- UX should be “zero instruction” intuitive
