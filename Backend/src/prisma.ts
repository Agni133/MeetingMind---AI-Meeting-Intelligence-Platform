import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("database url is missing check your env variables")
}

// prisma is the client used to interact with db here we are  giving adapterr to the connection string

const adapter = new PrismaPg({ connectionString });

// globally declaring the prisma client so not need to create any new instance every time 
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
    adapter,
    log: process.env.NODE_ENV == "development" ? ["error", "warn"] : ["error"],

});

if (process.env.NODE_ENV !== "production") {

    globalForPrisma.prisma = prisma;
}

}

