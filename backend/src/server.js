import app from "./app.js";
import env from "./config/env.js";
import { connectDatabase } from "./config/db.js";

async function startServer() {
  try {
    await connectDatabase();

    app.listen(env.port, () => {
      console.log(
        `[backend] listening on http://localhost:${env.port} (env: ${env.nodeEnv})`
      );
    });
  } catch (error) {
    console.error("[backend] failed to start:", error.message);
    process.exit(1);
  }
}

startServer();
