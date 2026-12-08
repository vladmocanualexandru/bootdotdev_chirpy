import {Request, Response} from "express";
import { config } from "../config.js";

export async function handlerMetricsInfo(req: Request, res: Response) : Promise<void>{
    res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.send(`<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited ${config.fileserverHits} times!</p>
  </body>
</html>`);
    res.status(200);

  
}

export async function handlerResetMetrics(req: Request, res: Response) : Promise<void>{
    config.fileserverHits = 0;

    res.setHeader("Content-Type", "text/plain;charset=utf-8");
    res.send("Metrics reset");
    res.status(200);
}