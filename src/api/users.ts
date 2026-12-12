import { Request, Response } from "express";
import { ForbiddenError, UnauthorizedError } from "../middleware/error.js";
import { createUser, deleteAllUsers, readUser } from "../db/queries/users.js";
import { config } from "../config.js";
import { checkPasswordHash, hashPassword } from "../auth.js";
import { NewUser } from "../db/schema.js";

export async function handlerAddUser(req: Request, res: Response) : Promise<void>{

    type requestBody = {
        email: string,
        password: string,
    };

    const reqBody:requestBody = req.body

    const hashedPassword = await hashPassword(reqBody.password);
    const createdUser = await createUser({ email: reqBody.email, hashedPassword: hashedPassword });

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify(createdUser);

    res.status(201).send(respBodyJson);
    return;
}

export async function handlerLogin(req: Request, res: Response) : Promise<void>{

    type requestBody = {
        email: string,
        password: string,
    };

    const reqBody:requestBody = req.body;

    const user = await readUser(reqBody.email);

    
    if (!user) {
        throw new UnauthorizedError("Incorrect email or password.");
    } else {
        const passIsLegit = await checkPasswordHash(reqBody.password, user.hashedPassword);
        
        if (!passIsLegit) {
            throw new UnauthorizedError("Incorrect email or password.");
        }
    }

    res.header("Content-Type", "application/json");
    const respBodyJson = JSON.stringify({ email: user.email, id: user.id, createdAt: user.createdAt, updatedAt: user.updatedAt });

    res.status(200).send(respBodyJson);
    return;
}

export async function handlerDeleteAllUsers(req: Request, res: Response) : Promise<void> {
    if (config.platform!="dev") {
        throw new ForbiddenError("Deleting all users is not allowed in non-dev environments.");
    }

    await deleteAllUsers();

    res.status(200).send({"message": "All users deleted successfully."});
}