import { db } from "../index.js";
import { NewChirp, chirps } from "../schema.js";
import { asc, eq } from 'drizzle-orm';

export async function createChirp(chirp: NewChirp) {
  const [result] = await db
    .insert(chirps)
    .values(chirp)
    .onConflictDoNothing()
    .returning();

  return result;
}

export async function deleteAllChirps() {
    await db.delete(chirps);
}

export async function readAllChirps(){
   const chirpsData = await db.select().from(chirps).orderBy(asc(chirps.createdAt));

   return chirpsData;
}

export async function readChirp(chirpId:string){
   const [chirp] = await db.select().from(chirps).where(eq(chirps.id, chirpId));

   return chirp;
}