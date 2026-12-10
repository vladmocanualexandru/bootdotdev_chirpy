import { Request, Response } from "express";
import { BadRequestError } from "../middleware/error.js";

type responseErrorData = {
    error: string;
};

type responseValidationData = {
    cleanedBody: string;
};

export async function handlerValidateChirp(req: Request, res: Response) : Promise<void>{

    type requestBody = {
        body: string;
    };

    const reqBody:requestBody = req.body

    if (reqBody.body.length > 140) {
        throw new BadRequestError("Chirp is too long. Max length is 140");
    }

    const reqBodyWords = reqBody.body.split(" ");
    const cleanedWords = [];

    const badWords = ["kerfuffle", "sharbert", "fornax"]
    for (const word of reqBodyWords) {
        if (badWords.includes(word.toLowerCase()) && !word.endsWith("!")) {
            cleanedWords.push("****");
        } else {
            cleanedWords.push(word);
        }
    }

    const respBody: responseValidationData = {
        cleanedBody: cleanedWords.join(" ")
    };

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(respBody);

    res.status(200).send(respBodyJson);
    return;
}