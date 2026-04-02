const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Docker App</title>
            <style>
                body {
                    background: #0f172a;
                    color: #38bdf8;
                    font-family: Arial, sans-serif;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    height: 100vh;
                    margin: 0;
                }
                .card {
                    text-align: center;
                    padding: 30px;
                    border-radius: 10px;
                    background: #1e293b;
                    box-shadow: 0 0 20px rgba(0,0,0,0.5);
                }
                h1 {
                    margin-bottom: 10px;
                }
                p {
                    color: #cbd5f5;
                }
            </style>
        </head>
        <body>
            <div class="card">
                <h1> Docker App Running</h1>
                <p>Containerization successful!</p>
                <p>Built by Dexter 💻</p>
            </div>
        </body>
        </html>
    `);
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});