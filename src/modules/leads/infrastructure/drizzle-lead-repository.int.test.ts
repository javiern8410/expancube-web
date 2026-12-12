import { leadRepositoryContract } from "../application/lead-repository.contract";
import { drizzleLeadRepository } from "./drizzle-lead-repository";

// Needs DATABASE_URL and migrations applied (pnpm test:int).
leadRepositoryContract("drizzle/postgres", () => drizzleLeadRepository);
