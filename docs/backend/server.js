const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === "/health") {
        res.writeHead(200, { 'Content-Type': "application/json" });

        res.end(JSON.stringify({
            status: "success",
            Message: "Insta Growth Kit API is working!"
        }));
    }else{
        res.end("Welcome to Insta Growth Kit!");
    }
});

server.listen(3002, () =>{
    console.log("server running at http://localhost:3002");
});