import { leadRepositoryContract } from "../application/lead-repository.contract";
import { createInMemoryLeadRepository } from "./in-memory-lead-repository";

leadRepositoryContract("in-memory", createInMemoryLeadRepository);
