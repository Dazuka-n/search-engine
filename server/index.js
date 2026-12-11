import { env } from './config/env.js';
import { seedIfEmpty } from './db/seed.js';
import { createApp } from './app.js';

const seededCount = seedIfEmpty();
if (seededCount > 0) {
  console.log(`[Seed] Populated ${seededCount} initial dummy tools.`);
}

const app = createApp();
const server = app.listen(env.port, () => {
  console.log(`Search Engine running at http://localhost:${env.port}`);
});

function shutdown(signal) {
  console.log(`\n[${signal}] Shutting Down Gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
