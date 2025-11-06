import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

// Keep all messages in memory
let messages = []; // stores all messages

wss.on("connection", ws => {
  console.log("client connected");

  // Send all previous messages to new client
  messages.forEach(msg => {
    if (ws.readyState === ws.OPEN) ws.send(msg);
  });

  ws.on("message", msg => {
    const messageStr = msg.toString();

    // Save to memory
    messages.push(messageStr);

    // Broadcast to all clients
    for (const client of wss.clients) {
      if (client.readyState === ws.OPEN) {
        client.send(messageStr);
      }
    }
  });

  ws.send("connected to Discratch WebSocket!");
});

console.log("WebSocket server running on port", PORT);
