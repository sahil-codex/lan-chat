import net from "node:net";
import readline from "node:readline";

const client = net.createConnection({
    host:"127.0.0.1",
    port:5000
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
client.on("connect", () =>{
    console.log("Connected to chat server!");
    console.log("Type a message and press Enter.");
});

rl.on("line", (message) => {
    client.write(`${message}\n`);
});

client.on("data", (data) =>{
    console.log("\n" + data.toString());
});

client.on("end", () => {
    console.log("Server ended its connection.");
});

client.on("close",() => {
    console.log("Disconnected from server.");
    rl.close();
});

client.on("error",(err) => {
    console.log("Client error:", err.message);
});