import app from "./app";
import { spawn } from "child_process";
import path from "path";

function startBot() {
  const botScript = path.resolve(__dirname, "../../telegram-bot/src/bot.js");
  const bot = spawn(process.execPath, [botScript], {
    stdio: "inherit",
    env: process.env,
  });
  bot.on("exit", (code, signal) => {
    console.log(`[Bot] exited (code=${code} signal=${signal}), restarting in 3s...`);
    setTimeout(startBot, 3000);
  });
  bot.on("error", (err) => {
    console.error("[Bot] failed to start:", err.message);
    setTimeout(startBot, 3000);
  });
  console.log("[Bot] started");
}

startBot();

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
