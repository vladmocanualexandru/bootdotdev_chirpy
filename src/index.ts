import express, { type Express, type Request, type Response } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponses } from './middleware/responseLogger.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerMetricsInfo, handlerResetMetrics } from './api/metrics.js';
import { handlerValidateChirp } from './api/validation.js';

const app = express();
const PORT = 8080;

app.use(middlewareLogResponses);

app.use("/app", middlewareMetricsInc, express.static("./src/app"));

app.get("/api/healthz", handlerReadiness);
app.post("/api/validate_chirp", handlerValidateChirp);

app.get("/admin/metrics", handlerMetricsInfo);
app.post("/admin/reset", handlerResetMetrics);


app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});