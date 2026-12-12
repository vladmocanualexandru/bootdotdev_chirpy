import express, { type Express, type Request, type Response } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponses } from './middleware/responseLogger.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerMetricsInfo } from './api/metrics.js';
import { handlerAddUser, handlerDeleteAllUsers, handlerLogin } from './api/users.js';
import { errorHandler } from './middleware/error.js';

import { migrate } from "drizzle-orm/aws-data-api/pg/migrator";
import { config } from './config.js';
import postgres from 'postgres';
import { drizzle } from "drizzle-orm/postgres-js";
import { handlerAddChirp, handlerGetAllChirps, handlerGetSingleChirp } from './api/chirps.js';

const migrationClient = postgres(config.db.dbURL, { max: 1 });
await migrate(drizzle(migrationClient), config.db.migrationConfig);

const app = express();

// middleware
app.use(express.json());
app.use(middlewareLogResponses);
app.use("/app", middlewareMetricsInc, express.static("./src/app"));

// api routes
app.get("/api/healthz", handlerReadiness);
app.post("/api/chirps", handlerAddChirp);
app.get("/api/chirps", handlerGetAllChirps);
app.get("/api/chirps/:chirpId", handlerGetSingleChirp);
app.post("/api/users", handlerAddUser);
app.post("/api/login", handlerLogin);

// admin routes
app.get("/admin/metrics", handlerMetricsInfo);
app.post("/admin/reset", handlerDeleteAllUsers);

// error handler
app.use(errorHandler);

// start listening 
app.listen(config.port, () => {
  console.log(`Server is running at http://localhost:${config.port}`);
});