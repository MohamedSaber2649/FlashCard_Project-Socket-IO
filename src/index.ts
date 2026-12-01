import { createApp } from "./app.ts";
import { Env } from "./lib/env.ts";
import { createServer } from "node:http";
import { createSocketServer } from "./sockets/ws.ts";
const app = createApp();
// create Express server
const httpServer = createServer(app);
const PORT = Env.PORT;
// socket server
createSocketServer(httpServer)

httpServer.listen(PORT, () => {
  console.log(`Flashcards server running at http://localhost:${PORT}`);
});
