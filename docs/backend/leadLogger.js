const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "leads.json");

function logLead(lead) {
    let leads = [];

    if (fs.existsSync(filePath)) {
        leads = JSON.parse(fs.readFileSync(filePath,"utfg"));
    }

    leads.push({
        ...lead,
        createdAt: new Date().toISOString()
    });

    fs.writeFileSync(filePath,JSON.stringify(leads,null,2));

    console.log("Lead saved successfully!");
}

module.exports = logLead;