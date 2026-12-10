import { Request, Response } from "express";
import { ForbiddenError } from "../middleware/error.js";
import { createUser, deleteAllUsers } from "../db/queries/users.js";
import { config } from "../config.js";

type responseErrorData = {
    error: string;
};

type userCreatedData = {
    id: string;
    email: string;
    createdAt: string;
    updatedAt: string;
};

export async function handlerAddUser(req: Request, res: Response) : Promise<void>{

    type requestBody = {
        email: string;
    };

    const reqBody:requestBody = req.body

    const createdUser = await createUser({ email: reqBody.email });


    // const reqBodyWords = reqBody.body.split(" ");
    // const cleanedWords = [];

    // const badWords = ["kerfuffle", "sharbert", "fornax"]
    // for (const word of reqBodyWords) {
    //     if (badWords.includes(word.toLowerCase()) && !word.endsWith("!")) {
    //         cleanedWords.push("****");
    //     } else {
    //         cleanedWords.push(word);
    //     }
    // }

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(createdUser);

    res.status(201).send(respBodyJson);
    return;
}

export async function handlerDeleteAllUsers(req: Request, res: Response) : Promise<void> {
    if (config.platform!="dev") {
        throw new ForbiddenError("Deleting all users is not allowed in non-dev environments.");
    }

    await deleteAllUsers();

    res.status(200).send({"message": "All users deleted successfully."});
}