const http = require("http");
const PORT = 4004;

const apidata = require("./apiCalling");
const { dataWrite, dataRead, dataDelete } = require("./usefsmodule");

const server = http.createServer(async (req, res) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.writeHead(200);
        return res.end();
    }

    if (req.url === "/msg" && req.method === "GET") {
        res.writeHead(200, { "Content-Type": "text/html" });
        return res.end("<h2>Greeting of the day!!!</h2>");
    }

 
    else if (req.url === "/data" && req.method === "GET") {
        try {
            const jsondata = await apidata();
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ msg: jsondata }));
        } catch (error) {
            res.writeHead(500);
            return res.end("Error fetching API");
        }
    }

    else if (req.url === "/datawrite" && req.method === "POST") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", async () => {
            try {
                const parsedData = JSON.parse(body); // convert JSON string to object
                const result = await dataWrite(parsedData);

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ msg: result }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Invalid JSON data" }));
            }
        });
    }


    else if (req.url === "/dataread" && req.method === "GET") {
        try {
            const result = await dataRead();
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ msg: result }));
        } catch (error) {
            res.writeHead(500);
            return res.end(JSON.stringify({ error: "Error reading file" }));
        }
    }

    
    else if (req.url === "/datadelete" && req.method === "DELETE") {
        try {
            const result = await dataDelete();
            res.writeHead(200, { "Content-Type": "application/json" });
            return res.end(JSON.stringify({ msg: result }));
        } catch (error) {
            res.writeHead(500);
            return res.end(JSON.stringify({ error: "Error deleting file" }));
        }
    }
    else if(req.url ==="/register" && req.method === "POST"){

       let arr=[];
         let body = "";
         req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", async () => {
            try {
                const parsedData = JSON.parse(body); 
                arr.push(parsedData);
                const result = await dataWrite(arr);

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ msg: result }));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Invalid JSON data" }));
            }
        });
    }

  
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h2 style='color:red'>Invalid request</h2>");
    }

});

server.listen(PORT, "127.0.0.1", () => {
    console.log("Server is listening on " + PORT);
});