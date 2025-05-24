## 🧼 MetaCleaner – Requirements Doc (Supports All File Types)

### ✅ Core Goal

A **beautiful, offline desktop app** that removes **hidden metadata** from any common file — in **one click**, with **zero learning curve**, **no internet**, and **great UX**.

---

## 💻 Platform & Stack

| Part           | Tech                                                  |
| -------------- | ----------------------------------------------------- |
| Shell          | Electron                                              |
| UI             | React + Plain CSS                                     |
| Metadata Tools | `ExifTool`, `FFmpeg`, `pdf-lib`, `mutagen`, `unoconv` |
| File I/O       | Node.js `fs`, `child_process`                         |
| Packaging      | Electron Builder                                      |

---

## 🚀 Building & Distribution

### Prerequisites

- Node.js (v16 or higher)
- npm (v7 or higher)
- For macOS builds: Xcode Command Line Tools
- For Windows builds: Windows 10/11
- For Linux builds: AppImage dependencies

### Build Commands

```bash
# Install dependencies
npm install

# Generate app icons (automatically runs before build)
npm run generate-icons

# Build for specific platform
npm run build:mac     # macOS (.dmg, .zip)
npm run build:win     # Windows (.exe, portable)
npm run build:linux   # Linux (.AppImage, .deb)

# Build for all platforms
npm run build:all
```

### Build Output

- macOS: `.dmg` installer and `.zip` archive
- Windows: NSIS installer (`.exe`) and portable executable
- Linux: `.AppImage` and `.deb` package

### App Icons

The app uses a modern, gradient-based shield icon with a checkmark, representing security and verification. Icons are automatically generated for all platforms using the included `generate-icons.js` script.

---

## 🧩 Supported File Types (All Core Use Cases)

| Type         | Formats                                | Tool Used                  |
| ------------ | -------------------------------------- | -------------------------- |
| 📷 Images    | JPG, PNG, WebP, HEIC, TIFF             | `ExifTool`                 |
| 📄 Documents | PDF, DOCX, PPTX, XLSX, ODT, RTF        | `pdf-lib`, `unoconv`       |
| 🎬 Video     | MP4, MOV, AVI, MKV, WebM               | `FFmpeg`, `ExifTool`       |
| 🎧 Audio     | MP3, FLAC, WAV, M4A, OGG               | `mutagen`, `ffmpeg`        |
| 🗜 Archives   | ZIP, RAR, 7Z – strip file comment tags | Custom parser              |
| 💻 Code      | Remove author comments (v2)            | Regex only (manual toggle) |

---

## 🧠 UX Features (No Bloat)

### 1. **Drag-and-Drop Any File(s)**

- Detect and list file types
- Display icons + status (🟡 "Ready", ✅ "Cleaned")
- Support for batch file processing
- Clear all files option

### 2. **Clean Button**

- One single `🧼 Clean Metadata` button
- Supports bulk/batch instantly
- Cleaned files saved with `-cleaned.ext` suffix in same folder
- Processing status indicator

### 3. **Minimal UI Feedback**

- List with filename + filetype + cleaning status
- Green ✓ when cleaned
- Red ❌ with tooltip if failed
- File output path display
- Error messages for failed operations

### 4. **Settings & Theme**

- Dark/Light mode toggle
- Works out-of-the-box with smart defaults
- "Auto overwrite" toggle in settings (advanced users only)

---

## 🎨 Simple UI Layout (Plain CSS)

```
+------------------------------------------------+
|        MetaCleaner 🔒   [ 🌙 Theme Toggle ]     |
|------------------------------------------------|
| 📁 Drag and drop any file here                 |
|                                                |
| + [ file1.jpg ]      🟡 Ready                  |
| + [ video.mp4 ]      🟡 Ready                  |
| + [ report.pdf ]     🟡 Ready                  |
|                                                |
|             [🧼 Clean Metadata]                |
|                                                |
| ✅ Cleaned files saved as -cleaned.ext         |
+------------------------------------------------+
```

- Font: System default sans-serif
- CSS: Flexbox, hover states, light transitions
- No external UI library
- Responsive design for all screen sizes

---

## 🔐 Privacy & Performance

| Requirement           | Why                                   |
| --------------------- | ------------------------------------- |
| 100% offline          | No data ever leaves machine           |
| Fast local processing | Use native binaries (ExifTool, etc.)  |
| No login / tracking   | Privacy-first UX                      |
| Local file handling   | All processing done on user's machine |

---

## 🧪 Test Cases

| Scenario                    | Expected Outcome                     |
| --------------------------- | ------------------------------------ |
| Drop 50 files (mixed types) | All cleaned or error shown if failed |
| Drop password-protected doc | Skip + explain                       |
| File with GPS metadata      | GPS stripped (verify via ExifTool)   |
| Offline use (no network)    | Fully functional                     |
| Invalid file types          | Clear error message displayed        |
| Batch processing            | Progress indicator for each file     |

---

## 🛠 Directory Structure

```
/metacleaner
  /src
    /components
      Icons.jsx
    /utils
      exif.js
      pdf.js
      video.js
      audio.js
    /styles
      app.css
    App.jsx
    main.js
    preload.js
  /scripts
    generate-icons.js
    copy-main.js
  /build
    /icons
  /public
  package.json
  vite.config.js
```

---

## 🚀 Versioning Plan

| Version | Features                       | Status      |
| ------- | ------------------------------ | ----------- |
| v1.0    | Images, PDFs, DOCX             | ✅ Complete |
| v1.1    | Add videos, audio, ZIP support | ✅ Complete |
| v1.2    | Settings, overwrite toggle     | ✅ Complete |
| v1.3    | Dark mode, enhanced UI         | ✅ Complete |
| v2.0    | Code comment stripper, CLI     | 🔄 Planned  |

---

## 💰 Monetization Plan (Optional)

| Tier  | Features                           | Price         | Status  |
| ----- | ---------------------------------- | ------------- | ------- |
| Free  | All features, no limits            | \$0           | ✅ Live |
| Pro   | Priority support + future features | \$19 one-time | 🔄 v2.0 |
| Teams | License key manager + CLI exporter | \$199/year    | 🔄 v2.0 |

---

## 📝 License

This project is private and unlicensed. All rights reserved.
