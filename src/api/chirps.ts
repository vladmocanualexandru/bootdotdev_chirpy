import { Request, Response } from "express";
import { BadRequestError, NotFoundError } from "../middleware/error.js";
import { createChirp, readAllChirps, readChirp } from "../db/queries/chirps.js";

export async function handlerAddChirp(req: Request, res: Response) : Promise<void>{

    type requestBody = {
        body: string,
        userId: string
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

    const newChirp = await createChirp({
        body: cleanedWords.join(" "),
        userId: reqBody.userId
    });

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(newChirp);

    res.status(201).send(respBodyJson);
    return;
}

export async function handlerGetAllChirps(req: Request, res: Response) {
    const allChirps = await readAllChirps();

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(allChirps);

    res.status(200).send(respBodyJson);
    return;
}

export async function handlerGetSingleChirp(req: Request, res: Response) {


    const chirp = await readChirp(req.params.chirpId as string);

    if (!chirp) {
        throw new NotFoundError("Chirp not found");
    }

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(chirp);

    res.status(200).send(respBodyJson);
    return;
}