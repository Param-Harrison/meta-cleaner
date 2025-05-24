# 🧼 MetaCleaner

A privacy-first desktop app that removes metadata from all major file types with one click.

## ✨ Features

- 🚀 **One-Click Cleaning**: Remove metadata from any file with a single click
- 🔒 **Privacy First**: 100% offline processing, no data leaves your machine
- 🎯 **Wide Format Support**: Images, Documents, Videos, Audio, Archives
- 🌓 **Modern UI**: Clean interface with dark/light mode
- 🔄 **Auto Updates**: Automatic version updates and notifications

## 📦 Installation

Download the latest release for your platform:

- [macOS (.dmg)](https://github.com/Param-Harrison/meta-cleaner/releases/latest)
- [Windows (.exe)](https://github.com/Param-Harrison/meta-cleaner/releases/latest)
- [Linux (.AppImage)](https://github.com/Param-Harrison/meta-cleaner/releases/latest)

## 🛠 Development

### Prerequisites

- Node.js (v16+)
- npm (v7+)
- Platform-specific build tools:
  - macOS: Xcode Command Line Tools
  - Windows: Windows 10/11
  - Linux: AppImage dependencies

### Required Setup for Distribution

#### macOS

1. Apple Developer Account ($99/year)
2. Create an App-Specific Password:
   - Go to Apple ID settings
   - Security > App-Specific Passwords
   - Create password for electron-builder
3. Create certificates:

   ```bash
   # Install certificate manager
   npm install -g electron-osx-sign

   # Create certificates
   electron-osx-sign --identity "Developer ID Application: Your Name (TEAM_ID)"
   ```

#### Windows

1. Code Signing Certificate:
   - Purchase from DigiCert, Sectigo, or similar
   - Install in Windows Certificate Store
2. Set environment variables:
   ```bash
   set CSC_LINK=path\to\certificate.pfx
   set CSC_KEY_PASSWORD=your_password
   ```

#### Linux

1. GPG Key for signing:

   ```bash
   # Generate GPG key
   gpg --full-generate-key

   # Export public key
   gpg --export --armor your@email.com > public.key
   ```

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for your platform
npm run build:mac     # macOS
npm run build:win     # Windows
npm run build:linux   # Linux
```

### Version Management

```bash
# Release a new version
npm run release:patch  # Bug fixes (0.0.x)
npm run release:minor  # New features (0.x.0)
npm run release:major  # Breaking changes (x.0.0)
```

### Environment Setup

Create a `.env` file in the project root:

```env
# GitHub
GH_TOKEN=your_github_token

# macOS
CSC_LINK=path/to/certificate.p12
CSC_KEY_PASSWORD=your_password
APPLE_ID=your@email.com
APPLE_ID_PASSWORD=app_specific_password

# Windows
CSC_LINK=path/to/certificate.pfx
CSC_KEY_PASSWORD=your_password

# Linux
GPG_PRIVATE_KEY=your_private_key
```

## 📁 Supported File Types

| Type      | Formats                         |
| --------- | ------------------------------- |
| 📷 Images | JPG, PNG, WebP, HEIC, TIFF      |
| 📄 Docs   | PDF, DOCX, PPTX, XLSX, ODT, RTF |
| 🎬 Video  | MP4, MOV, AVI, MKV, WebM        |
| 🎧 Audio  | MP3, FLAC, WAV, M4A, OGG        |
| 🗜 Archive | ZIP, RAR, 7Z                    |

## 🔧 Project Structure

```
/metacleaner
  /src
    /components    # React components
    /utils        # File processing utilities
    /styles       # CSS styles
    main.js       # Electron main process
    preload.js    # Preload scripts
  /scripts        # Build scripts
  /build          # Build resources
  /public         # Static assets
```

## 📝 License

This project is private and unlicensed. All rights reserved.
