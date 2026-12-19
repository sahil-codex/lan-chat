import net from "node:net";
const server = net.createServer((socket) => {
    console.log("A client has connected!");
});

server.listen(5000, () => {
    console.log("Server is listening on port 5000")
});