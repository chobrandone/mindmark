-- CreateEnum
CREATE TYPE "ProjectKind" AS ENUM ('COMPANY', 'FOUNDER_EXPERIENCE');

-- AlterTable
ALTER TABLE "BookingSettings" ADD COLUMN     "enabled" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Inquiry" ADD COLUMN     "timeline" TEXT,
ADD COLUMN     "workflow" TEXT;

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "kind" "ProjectKind" NOT NULL DEFAULT 'COMPANY',
ADD COLUMN     "scope" TEXT,
ADD COLUMN     "scopeFr" TEXT,
ADD COLUMN     "videoUrl" TEXT;
