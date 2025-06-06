const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const shieldIconSvg = `
<svg viewBox="0 0 24 26" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Modern teal-blue gradient -->
    <linearGradient id="mainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#14B8A6;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#0D9488;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#0F766E;stop-opacity:1" />
    </linearGradient>
    
    <!-- Subtle highlight gradient -->
    <linearGradient id="highlightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:0.25" />
      <stop offset="100%" style="stop-color:#FFFFFF;stop-opacity:0.05" />
    </linearGradient>
    
    <!-- Soft shadow -->
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F766E" flood-opacity="0.15"/>
    </filter>
    
    <!-- Inner glow -->
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="0.5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    
    <!-- Subtle noise texture -->
    <filter id="noise">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise"/>
      <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.02 0"/>
    </filter>
  </defs>
  
  <!-- Background with subtle noise -->
  <rect x="0" y="0" width="24" height="26" rx="6" fill="#000000" opacity="0.02" filter="url(#noise)"/>
  
  <!-- Main shape with gradient -->
  <path fill="url(#mainGradient)" filter="url(#shadow)" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
  
  <!-- Subtle highlight -->
  <path fill="url(#highlightGradient)" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" opacity="0.1" />
  
  <!-- Inner glow -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.2" filter="url(#glow)" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
  
  <!-- Modern checkmark -->
  <path fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" d="M8 12l3 3 5-5" />
  
  <!-- Decorative elements -->
  <path d="M12 2v20" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.1" stroke-dasharray="1 1" />
  <path d="M3 7h18" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.1" stroke-dasharray="1 1" />
  <path d="M3 13h18" stroke="#FFFFFF" stroke-width="0.3" stroke-opacity="0.1" stroke-dasharray="1 1" />
  
  <!-- Top highlight -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.2" d="M12 2L21 7" />
  
  <!-- Bottom highlight -->
  <path fill="none" stroke="#FFFFFF" stroke-width="0.5" stroke-opacity="0.1" d="M3 13L21 13" />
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