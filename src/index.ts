import { createApp } from "./app.ts";
import { Env } from "./lib/env.ts";
const app = createApp();
const PORT = Env.PORT;

app.listen(PORT, () => {
  console.log(`Flashcards server running at http://localhost:${PORT}`);
});
