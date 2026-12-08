import {Request, Response} from "express";

type responseErrorData = {
    error: string;
};

type responseValidationData = {
    valid: boolean;
};

export async function handlerValidateChirp(req: Request, res: Response) : Promise<void>{
    let body = "";

    req.on("data", chunk => {
        body += chunk;
    });

    req.on("end", () => {
        try {
            const parsedBody = JSON.parse(body) as { body: string};

            if (parsedBody.body.length > 140) {
                throw new Error("Chirp is too long");
            }

            const respBody: responseValidationData = {
                valid: true
            };

            res.header("Content-Type", "application/json");
            const respBodyJson = JSON.stringify(respBody);

            res.status(200).send(respBodyJson);
            return;
            
        } catch (error) {
            const respBody: responseErrorData = {
                error: (error as Error).message
            };

            res.header("Content-Type", "application/json");
            const respBodyJson = JSON.stringify(respBody);

            res.status(400).send(respBodyJson);
            return;
        }
    });
}