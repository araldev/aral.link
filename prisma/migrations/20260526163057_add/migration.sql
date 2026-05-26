/*
  Warnings:

  - A unique constraint covering the columns `[customCode]` on the table `Url` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[shortUrl]` on the table `Url` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Url" ADD COLUMN "customCode" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Url_customCode_key" ON "Url"("customCode");

-- CreateIndex
CREATE UNIQUE INDEX "Url_shortUrl_key" ON "Url"("shortUrl");
