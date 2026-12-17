import express, { type Express } from 'express';
import { config } from './config.js';
import { connectToDatabase } from "./db.js";
import { healthRouter } from "./routes/health.js";

const app: Express = express();

app.use('/health', healthRouter);

await connectToDatabase(config.mongoUri);

app.listen(config.port, () => {
  console.log(`Backend listening on port ${config.port}`);
});
