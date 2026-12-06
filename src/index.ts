import express, { type Express, type Request, type Response } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponses } from './middleware/responseLogger.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerMetricsInfo, handlerResetMetrics } from './api/metrics.js';

const app = express();
const PORT = 8080;

app.use("/app", middlewareMetricsInc, express.static("./src/app"));
app.use(middlewareLogResponses);
app.get("/api/healthz", handlerReadiness);
app.get("/api/metrics", handlerMetricsInfo);
app.get("/api/reset", handlerResetMetrics);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});