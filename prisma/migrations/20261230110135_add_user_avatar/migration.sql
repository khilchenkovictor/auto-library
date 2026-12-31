/*
  Warnings:

  - You are about to alter the column `title` on the `ForumTopic` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(200)`.
  - You are about to alter the column `tokenHash` on the `RefreshToken` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Char(64)`.
  - You are about to alter the column `userAgent` on the `RefreshToken` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(512)`.
  - The `ip` column on the `RefreshToken` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - You are about to alter the column `name` on the `User` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(100)`.
  - You are about to alter the column `username` on the `User` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `email` on the `User` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(254)`.
  - You are about to alter the column `passwordHash` on the `User` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Char(60)`.

*/
-- AlterTable
ALTER TABLE "ForumReply" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "ForumTopic" ALTER COLUMN "title" SET DATA TYPE VARCHAR(200),
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "RefreshToken" ALTER COLUMN "tokenHash" SET DATA TYPE CHAR(64),
ALTER COLUMN "userAgent" SET DATA TYPE VARCHAR(512),
DROP COLUMN "ip",
ADD COLUMN     "ip" INET;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "avatar" VARCHAR(255),
ALTER COLUMN "name" SET DATA TYPE VARCHAR(100),
ALTER COLUMN "username" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "email" SET DATA TYPE VARCHAR(254),
ALTER COLUMN "passwordHash" SET DATA TYPE CHAR(60);
