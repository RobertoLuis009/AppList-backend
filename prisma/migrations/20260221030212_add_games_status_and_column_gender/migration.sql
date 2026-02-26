-- AlterTable
ALTER TABLE "Games" ADD COLUMN "gender" TEXT;

-- CreateTable
CREATE TABLE "GamesStatus" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "statusId" INTEGER NOT NULL,
    "gamesId" INTEGER NOT NULL,
    CONSTRAINT "GamesStatus_gamesId_fkey" FOREIGN KEY ("gamesId") REFERENCES "Games" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
