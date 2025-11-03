import { WebSocketServer } from "ws";

const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

wss.on("connection", ws => {
  console.log("client connected");
  ws.on("message", msg => {
    for (const client of wss.clients) {
      if (client.readyState === ws.OPEN) client.send(msg.toString());
    }
  });
  ws.send("connected to Discratch WebSocket!");
});

console.log("WebSocket server running on port", PORT);
