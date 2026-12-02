import "dotenv/config";
import express from "express";
import cors from "cors";
import { initDb } from "./db";
import authRouter from "./routes/auth";

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not set");
}

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRouter);

const port = Number(process.env.PORT) || 3001;

initDb()
  .then(() => {
    app.listen(port, () => console.log(`Backend listening on :${port}`));
  })
  .catch((err) => {
    console.error("Failed to init DB", err);
    process.exit(1);
  });
