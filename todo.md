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
- [ ] Add support for more image formats (TIFF, BMP, PNG)
- [ ] Implement batch processing optimization
- [ ] Add image preview before/after cleaning

### 📄 PDFs

- [x] Use `pdf-lib` to remove author, producer, keywords
- [x] Save cleaned copy with `-cleaned.pdf` suffix
- [ ] Add support for encrypted PDFs
- [ ] Implement PDF preview
- [ ] Add option to remove annotations and form fields

### 📁 Office Docs (DOCX, PPTX, XLSX)

- [x] Integrate `unoconv` to clean metadata
- [x] Handle Word/Excel comments and revisions
- [x] Support ODT and RTF formats
- [ ] Add support for password-protected documents
- [ ] Implement document preview
- [ ] Add option to remove track changes and comments

### 🎬 Video (MP4, MOV, MKV)

- [x] Use FFmpeg to remove metadata tags
- [x] Confirm metadata cleared via `ffprobe`
- [x] Support AVI and WebM formats
- [ ] Add video thumbnail preview
- [ ] Implement progress tracking for large files
- [ ] Add support for more video codecs

### 🎧 Audio (MP3, FLAC)

- [x] Use `mutagen` or FFmpeg to strip ID3 tags
- [x] Support M4A and OGG formats
- [ ] Add audio waveform preview
- [ ] Implement batch processing for audio files
- [ ] Add support for more audio formats (WAV, AIFF)

### 🗜️ Archives (ZIP, RAR)

- [x] Strip comment and embedded metadata
- [x] Add fallback if unsupported
- [x] Support 7Z format
- [ ] Add archive contents preview
- [ ] Implement password-protected archive support
- [ ] Add support for more archive formats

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
- [ ] Add keyboard shortcuts for common actions
- [ ] Implement file type filtering in drop zone
- [ ] Add tooltips for advanced features
- [ ] Implement error recovery suggestions
- [ ] Add welcome screen for first-time users
- [ ] Implement proper error messages and recovery flows

---

## ⚙️ System Features

- [x] Offline mode enforcement (no network calls)
- [x] File error handling (e.g. encrypted, unreadable)
- [x] Multi-platform testing: macOS, Windows, Linux
- [x] Implement privacy-first UX (no login/tracking)
- [ ] Add auto-update functionality
- [ ] Implement crash reporting (opt-in)
- [ ] Add system tray integration
- [ ] Implement file association on install
- [ ] Add right-click context menu integration
- [ ] Implement proper file permissions handling
- [ ] Add support for large file handling (>2GB)
- [ ] Implement proper memory management for batch processing

---

## 📦 Packaging & Distribution

- [x] Build Windows `.exe` with installer
- [x] Build macOS `.dmg`
- [x] Build Linux `.AppImage`
- [ ] Code sign for each platform
- [x] Create portable Windows executable
- [x] Create Linux `.deb` package
- [ ] Set up automated builds with GitHub Actions
- [ ] Implement proper versioning strategy
- [ ] Create and maintain changelog
- [ ] Set up proper release channels (stable/beta)
- [ ] Implement proper update notifications
- [ ] Add telemetry opt-in for usage statistics
- [ ] Create proper documentation for each platform

---

## 🧪 Testing & Quality Assurance

- [x] Test batch clean (50+ files)
- [x] Validate cleaned files with ExifTool/pdfinfo
- [x] Test drag/drop and fallback browse on all platforms
- [x] Ensure 100% local operation (offline testing)
- [x] Test password-protected document handling
- [x] Verify GPS metadata stripping
- [ ] Add unit tests for core functionality
- [ ] Implement integration tests
- [ ] Add end-to-end testing
- [ ] Set up automated testing pipeline
- [ ] Add performance benchmarks
- [ ] Implement memory leak testing
- [ ] Add accessibility testing
- [ ] Create test documentation

---

## 📚 Documentation

- [ ] Create comprehensive user guide
- [ ] Add inline help system
- [ ] Create troubleshooting guide
- [ ] Add FAQ section
- [ ] Create developer documentation
- [ ] Add API documentation
- [ ] Create contribution guidelines
- [ ] Add privacy policy
- [ ] Create terms of service
- [ ] Add license information

---

## 🔒 Security & Privacy

- [ ] Implement secure file handling
- [ ] Add file integrity verification
- [ ] Implement secure temporary file handling
- [ ] Add secure deletion of original files
- [ ] Implement proper error logging
- [ ] Add security audit
- [ ] Create security policy
- [ ] Implement proper sandboxing
- [ ] Add security headers
- [ ] Implement proper CSP

---

## 📌 Notes

- All tools must run locally (no cloud APIs)
- Prioritize startup speed and minimal memory footprint
- UX should be "zero instruction" intuitive
- Focus on security and privacy
- Ensure cross-platform compatibility
- Maintain performance with large files
- Keep the app lightweight and fast
