import { db } from "../index.js";
import { NewUser, UserCreated, users } from "../schema.js";
import { eq } from 'drizzle-orm';

export async function createUser(user: NewUser): Promise<UserCreated> {
  const [result] = await db
    .insert(users)
    .values(user)
    .onConflictDoNothing()
    .returning({
      id: users.id,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
      email: users.email
    });
  return result;
}

export async function deleteAllUsers() {
    await db.delete(users);
}

export async function readUser(email:string){
   const [user] = await db.select().from(users).where(eq(users.email, email));

   return user;
}