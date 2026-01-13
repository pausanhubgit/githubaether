const http = require("http");
import http from http;

const server =http.createServer((request, response)=>{
response.end("Hello world");
});

server.listen(5000,()=>{
    console.log('server running at port 5000')
});