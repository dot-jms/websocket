import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

// GLOBAL memory for cloud vars
let cloudVars = {}; // key-value store for your variables

wss.on("connection", ws => {
  console.log("client connected");

  // send current state to new client
  ws.send(JSON.stringify({ type: "init", data: cloudVars }));

  ws.on("message", msg => {
    const message = JSON.parse(msg.toString());

    // if the message is an update to cloud vars
    if (message.type === "update") {
      // update server memory
      cloudVars[message.key] = message.value;

      // broadcast to all clients
      for (const client of wss.clients) {
        if (client.readyState === ws.OPEN) {
          client.send(JSON.stringify({ type: "update", key: message.key, value: message.value }));
        }
      }
    }
  });

  ws.send(JSON.stringify({ type: "connected", msg: "connected to Discratch WebSocket!" }));
});

console.log("WebSocket server running on port", PORT);
