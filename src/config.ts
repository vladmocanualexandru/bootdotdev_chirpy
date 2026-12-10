import { MigrationConfig } from "drizzle-orm/migrator";

process.loadEnvFile();

const migrationConfig: MigrationConfig = {
  migrationsFolder: "./src/db/migrations"
}

type DBConfig = {
  migrationConfig: MigrationConfig;
  dbURL: string;
}

type APIConfig = {
  platform: string;
  fileserverHits: number;
  port:number;
  db: DBConfig
};



export const config : APIConfig = {
    fileserverHits:0,
    port: parseInt(process.env.PORT as string),
    platform: process.env.PLATFORM as string,
    db: {
      migrationConfig: migrationConfig,
      dbURL: process.env.DB_URL as string,
    }
};

