import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const app = express();
const port = process.env.PORT || 5173;

app.use(express.static(dist));

app.get("*", (_request, response) => {
  response.sendFile(path.join(dist, "index.html"));
});

app.listen(port, "127.0.0.1", () => {
  console.log(`LA ESPERANZA prototype served at http://127.0.0.1:${port}`);
});
