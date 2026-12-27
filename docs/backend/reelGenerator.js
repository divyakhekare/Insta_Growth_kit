const fs = require("fs");
const path = require("path");

function generateReel() {
    const reel = `
    <svg width="1080" height="1920" xmlns="http://www.w3.org/2000/svg">
        <rect width="1080" height="1920" fill="#f8dce8"/>

        <text x="540" y="300"
            text-anchor="middle"
            font-size="75"
            fill="#88445f">
            THE GLOW EDIT
        </text>

        <text x="540" y="750"
            text-anchor="middle"
            font-size="90"
            font-weight="bold"
            fill="#9b2457">
            GLOW SERUM
        </text>

        <text x="540" y="1050"
            text-anchor="middle"
            font-size="55"
            fill="#604b55">
            Glow Naturally Every Day
        </text>

        <text x="540" y="1450"
            text-anchor="middle"
            font-size="65"
            font-weight="bold"
            fill="#c2185b">
            COMMENT PRICE
        </text>
    </svg>`;

    const outputPath = path.join(__dirname, "reel-demo.svg");
    fs.writeFileSync(outputPath, reel);

    console.log("Reel demo created successfully!");
}

module.exports = generateReel;