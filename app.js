const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! I am Waniya Siddiqui, Roll No: SE241096. Welcome to my DevOps Assignment!');
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
