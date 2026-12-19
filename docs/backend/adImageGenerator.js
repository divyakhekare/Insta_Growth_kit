const fs = require("fs");
const path = require("path");

function escapeXml(text) {
  return String(text).replace(/[<>&'"]/g, (char) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;"
  })[char]);
}

function generateAdImage(productName, tagline) {
  const product = escapeXml(productName);
  const message = escapeXml(tagline);

  const svg = `
  <svg width="1080" height="1080"
  xmlns="http://www.w3.org/2000/svg">

    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FCE4EC"/>
        <stop offset="100%" stop-color="#F8BBD0"/>
      </linearGradient>
    </defs>

    <rect width="1080" height="1080" fill="url(#bg)"/>

    <circle cx="100" cy="100" r="90" fill="#FFFFFF" opacity="0.3"/>
    <circle cx="970" cy="950" r="130" fill="#FFFFFF" opacity="0.3"/>

    <rect x="90" y="90" width="900" height="900"
    rx="45" fill="#FFFFFF" opacity="0.85"/>

    <text x="540" y="220" text-anchor="middle"
    font-size="35" letter-spacing="8"
    fill="#AD1457" font-family="Arial">
      THE GLOW EDIT
    </text>

    <circle cx="540" cy="470" r="190"
    fill="#F8BBD0"/>

    <text x="540" y="490" text-anchor="middle"
    font-size="65" font-weight="bold"
    fill="#880E4F" font-family="Arial">
      ${product}
    </text>

    <text x="540" y="750" text-anchor="middle"
    font-size="38" fill="#880E4F"
    font-family="Arial">
      ${message}
    </text>

    <rect x="350" y="820" width="380" height="85"
    rx="42" fill="#AD1457"/>

    <text x="540" y="875" text-anchor="middle"
    font-size="35" font-weight="bold"
    fill="#FFFFFF" font-family="Arial">
      SHOP NOW
    </text>

  </svg>`;

  const outputPath = path.join(__dirname, "ad-image.svg");
  fs.writeFileSync(outputPath, svg);

  console.log("Professional Instagram Ad created!");
}

module.exports = generateAdImage;