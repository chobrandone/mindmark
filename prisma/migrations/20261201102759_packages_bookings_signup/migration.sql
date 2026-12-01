-- CreateEnum
CREATE TYPE "PackageKind" AS ENUM ('PACKAGE', 'RETAINER', 'SUBSCRIPTION', 'PROGRAM', 'PARTNERSHIP');

-- CreateEnum
CREATE TYPE "BookingStatus" AS ENUM ('REQUESTED', 'CONFIRMED', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "MeetingType" AS ENUM ('VIDEO', 'PHONE', 'IN_PERSON');

-- AlterEnum
ALTER TYPE "InquiryType" ADD VALUE 'NETWORK_SIGNUP';

-- AlterTable
ALTER TABLE "Inquiry" ADD COLUMN     "interests" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "profileType" TEXT;

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "gallery" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "ServicePackage" (
    "id" TEXT NOT NULL,
    "division" "Division" NOT NULL,
    "kind" "PackageKind" NOT NULL DEFAULT 'PACKAGE',
    "name" TEXT NOT NULL,
    "nameFr" TEXT,
    "summary" TEXT NOT NULL,
    "summaryFr" TEXT,
    "features" TEXT NOT NULL,
    "featuresFr" TEXT,
    "priceLabel" TEXT,
    "priceLabelFr" TEXT,
    "highlighted" BOOLEAN NOT NULL DEFAULT false,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ServicePackage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Booking" (
    "id" TEXT NOT NULL,
    "status" "BookingStatus" NOT NULL DEFAULT 'REQUESTED',
    "startsAt" TIMESTAMP(3) NOT NULL,
    "durationMin" INTEGER NOT NULL DEFAULT 45,
    "meetingType" "MeetingType" NOT NULL DEFAULT 'VIDEO',
    "visitorTz" TEXT,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "company" TEXT,
    "country" TEXT,
    "service" TEXT,
    "topic" TEXT NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'en',
    "consent" BOOLEAN NOT NULL DEFAULT false,
    "internalNotes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Booking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BookingSettings" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "timezone" TEXT NOT NULL DEFAULT 'America/New_York',
    "weekdays" INTEGER[] DEFAULT ARRAY[1, 2, 3, 4, 5]::INTEGER[],
    "startHour" INTEGER NOT NULL DEFAULT 9,
    "endHour" INTEGER NOT NULL DEFAULT 17,
    "slotMinutes" INTEGER NOT NULL DEFAULT 45,
    "minNoticeHours" INTEGER NOT NULL DEFAULT 24,
    "maxDaysAhead" INTEGER NOT NULL DEFAULT 45,
    "blockedDates" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "BookingSettings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ServicePackage_division_published_idx" ON "ServicePackage"("division", "published");

-- CreateIndex
CREATE INDEX "Booking_startsAt_idx" ON "Booking"("startsAt");

-- CreateIndex
CREATE INDEX "Booking_status_idx" ON "Booking"("status");
