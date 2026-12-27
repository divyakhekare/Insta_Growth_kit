const fs = require("fs");
const path = require("path");

function escapeXml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function generateAdImage(productName, tagline) {
    const product = escapeXml(productName);
    const message = escapeXml(tagline);

    const svg = `
    <svg width="1080" height="1080" xmlns="http://www.w3.org/2000/svg">

        <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f8dce8"/>
                <stop offset="100%" stop-color="#f5b8d0"/>
            </linearGradient>
        </defs>

        <rect width="1080" height="1080" fill="url(#bg)"/>

        <rect x="100" y="100" width="880" height="880"
            rx="45" fill="#fffafc"/>

        <circle cx="540" cy="480" r="210" fill="#f3c4d5"/>

        <text x="540" y="250"
            text-anchor="middle"
            font-size="55"
            letter-spacing="8"
            fill="#88445f"
            font-family="Arial">
            THE GLOW EDIT
        </text>

        <text x="540" y="510"
            text-anchor="middle"
            font-size="65"
            font-weight="bold"
            fill="#9b2457"
            font-family="Arial">
            ${product}
        </text>

        <text x="540" y="750"
            text-anchor="middle"
            font-size="40"
            fill="#604b55"
            font-family="Arial">
            ${message}
        </text>

        <rect x="350" y="820" width="380" height="85"
            rx="42" fill="#c2185b"/>

        <text x="540" y="875"
            text-anchor="middle"
            font-size="38"
            font-weight="bold"
            fill="#ffffff"
            font-family="Arial">
            SHOP NOW
        </text>

    </svg>`;

    const fileName = productName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

    const outputPath = path.join(
        __dirname,
        `${fileName}-ad.svg`
    );

    fs.writeFileSync(outputPath, svg);

    console.log(`Ad created: ${fileName}-ad.svg`);
}

module.exports = generateAdImage;