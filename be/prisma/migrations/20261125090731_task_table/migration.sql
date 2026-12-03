/*
  Warnings:

  - You are about to drop the `ProductReview` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "ProductReview";

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "title" TEXT NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);
