const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const shieldIconSvg = `
<svg viewBox="0 0 24 26" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#4F46E5;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#6366F1;stop-opacity:1" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="0.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  <!-- Main shield with gradient -->
  <path fill="url(#shieldGradient)" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
  
  <!-- Inner glow effect -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.2" filter="url(#glow)" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
  
  <!-- Elegant checkmark -->
  <path fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M8 12l3 3 5-5" />
  
  <!-- Decorative elements -->
  <path d="M12 2v20" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.15" stroke-dasharray="1 1" />
  <path d="M3 7h18" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.15" stroke-dasharray="1 1" />
  <path d="M3 13h18" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.15" stroke-dasharray="1 1" />
  
  <!-- Subtle highlight -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.1" d="M12 2L3 7" />
</svg>
`;

async function generateIcons() {
  const buildDir = path.join(__dirname, '../build/icons');
  
  // Create build directory if it doesn't exist
  if (!fs.existsSync(buildDir)) {
    fs.mkdirSync(buildDir, { recursive: true });
  }

  // Generate PNG icons
  const sizes = [16, 32, 64, 128, 256, 512, 1024];
  
  for (const size of sizes) {
    await sharp(Buffer.from(shieldIconSvg))
      .resize(size, size)
      .png()
      .toFile(path.join(buildDir, `icon-${size}.png`));
  }

  // Generate macOS .icns
  const icnsDir = path.join(buildDir, 'icon.iconset');
  if (!fs.existsSync(icnsDir)) {
    fs.mkdirSync(icnsDir, { recursive: true });
  }

  const macSizes = {
    'icon_16x16.png': 16,
    'icon_16x16@2x.png': 32,
    'icon_32x32.png': 32,
    'icon_32x32@2x.png': 64,
    'icon_128x128.png': 128,
    'icon_128x128@2x.png': 256,
    'icon_256x256.png': 256,
    'icon_256x256@2x.png': 512,
    'icon_512x512.png': 512,
    'icon_512x512@2x.png': 1024
  };

  for (const [filename, size] of Object.entries(macSizes)) {
    await sharp(Buffer.from(shieldIconSvg))
      .resize(size, size)
      .png()
      .toFile(path.join(icnsDir, filename));
  }

  // Generate Windows .ico
  const icoSizes = [16, 32, 48, 64, 128, 256];
  const icoBuffers = await Promise.all(
    icoSizes.map(size =>
      sharp(Buffer.from(shieldIconSvg))
        .resize(size, size)
        .png()
        .toBuffer()
    )
  );

  await sharp(icoBuffers[0])
    .joinChannel(icoBuffers)
    .toFile(path.join(buildDir, 'icon.ico'));

  console.log('Icons generated successfully!');
}

generateIcons().catch(console.error); 