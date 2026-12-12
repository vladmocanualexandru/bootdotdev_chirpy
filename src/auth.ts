import argon2 from "argon2";

export function hashPassword(password: string): Promise<string> {
    return argon2.hash(password);
}

export async function checkPasswordHash(password: string, hash: string): Promise<boolean>{ 
    const isValid = await argon2.verify(hash, password);
    return isValid;
}