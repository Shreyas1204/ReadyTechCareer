/*
  Warnings:

  - Added the required column `defaultCodeC` to the `Problem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `defaultCodeJava` to the `Problem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `defaultCodePython` to the `Problem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `harnessC` to the `Problem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `harnessJava` to the `Problem` table without a default value. This is not possible if the table is not empty.
  - Added the required column `harnessPython` to the `Problem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Problem" ADD COLUMN     "defaultCodeC" TEXT NOT NULL,
ADD COLUMN     "defaultCodeJava" TEXT NOT NULL,
ADD COLUMN     "defaultCodePython" TEXT NOT NULL,
ADD COLUMN     "harnessC" TEXT NOT NULL,
ADD COLUMN     "harnessJava" TEXT NOT NULL,
ADD COLUMN     "harnessPython" TEXT NOT NULL;
