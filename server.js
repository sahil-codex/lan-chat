import net from "node:net";

const clients = new Set();
let nextClientId = 1;

const server = net.createServer((socket) => {
    const clientId = nextClientId++;

    clients.add(socket);

    console.log(`Client ${clientId} has connected!`);
    console.log(`Total clients ${clients.size}`);

    socket.on("data", (data) => {
        const message = data.toString();
        console.log(`Client ${clientId} says: ${message}`);
        
        for(const client of clients){
            if(client !== socket && !client.destroyed){
                client.write(`Client ${clientId}: ${message}`);
            }
        }
    })

    socket.on("close", () => {
        clients.delete(socket);
        console.log(`Client ${clientId} disconnected.`);
        console.log(`Total clients: ${clients.size}`);
    })

    socket.on("error", (err) => {
        console.log(`Client ${clientId} error:`, err.message);
    })
});
server.listen(5000, () => {
    console.log("Server is listening on port 5000")
});