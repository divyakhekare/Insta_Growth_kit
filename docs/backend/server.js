const http = require("http");
const generateAdImage = require("./adImageGenerator.js")

const classifyComment = require("./commentClassifier.js");
const canReply = require("../replyGuard.js");
const logLead = require("./leadLogger.js");
const getReply = require("./replyTemplates.js");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health" && req.method === "GET") {
        res.writeHead(200);
        return res.end(JSON.stringify({
            status: "success",
            message: "Insta Growth Kit API is working!"
        }));
    }

    if (req.url === "/comment" && req.method === "POST") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);

                const commentType = classifyComment(data.comment || "");
                const replyAllowed = canReply(commentType);

                if (replyAllowed) {
                    logLead({
                        username: data.username || "unknown",
                        comment: data.comment || "",
                        product: data.product || "Demo Product"
                    });
                }

                res.writeHead(200);
                res.end(JSON.stringify({
                    status: "success",
                    commentType,
                    replyAllowed,
                    suggestedReply: replyAllowed ?
                getReply(commentType): null
                }));

            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({
                    status: "error",
                    message: "Invalid request"
                }));
            }
        });

        return;
    }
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

    res.writeHead(404);
    res.end(JSON.stringify({
        status: "error",
        message: "Route not found"
    }));
});

server.listen(3004, () => {
    console.log("Server running at http://localhost:3002");
});