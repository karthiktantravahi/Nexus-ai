import dotenv from "dotenv";

console.log(dotenv.config());
console.log("PORT:", process.env.PORT);
console.log("MONGODB_URI exists:", !!process.env.MONGODB_URI);

import app from "./src/app.js";
import connectDatabase from "./src/config/database.js";
import config from "./src/config/index.js";

await connectDatabase();

app.listen(config.env.port, () => {
  console.log(`🚀 Server running on port ${config.env.port}`);
});
