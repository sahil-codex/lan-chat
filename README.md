# Node.js TCP Chat

A small multi-client chat app built with Node.js’s built-in `net` module. A server accepts TCP connections and broadcasts messages to the other connected clients.

## Features

- Multiple clients can connect to one server.
- Messages are broadcast to other connected clients.
- The server logs connections, disconnections, and received messages.
- Clients can run on the same computer or on devices on the same local network.

## Requirements

- [Node.js](https://nodejs.org/)
- A terminal or command prompt

## Project files

```text
.
├── client.js
├── server.js
└── package.json
