import net from "node:net";

const client = net.createConnection({
    host:"127.0.0.1",
    port:5000
});

client.on("connect", () =>{
    console.log("Succesfully connected to the server!");
});