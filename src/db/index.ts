import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@/lib/env";
import * as schema from "./schema";

type Db = ReturnType<typeof createDb>;

function createDb() {
  return drizzle(env().DATABASE_URL, { schema, casing: "snake_case" });
}

let instance: Db | undefined;

export function db(): Db {
  instance ??= createDb();
  return instance;
}
