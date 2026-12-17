const http = require("http");

http.get("http:/localhost:3002/health", (res) => { 
    let data ="";
    res.on("data", (chunk) => {
        data += chunk;
    });

    res.on("end" , () =>{
        console.log("Server Status:", res.statusCode);
        console.log("Response:", data);
    });
}).on("error", (err) => {
    console.log("Server Error:",err.message);
});