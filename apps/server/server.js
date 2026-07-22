import dotenv from "dotenv";
import app from "./src/app.js";
import config from "./src/config/index.js";

dotenv.config();

app.listen(config.env.port, () => {
  console.log(
    `🚀 Server running in ${config.env.nodeEnv} mode on http://localhost:${config.env.port}`,
  );
});
