-- AlterTable
ALTER TABLE "Faq" ADD COLUMN     "answerFr" TEXT,
ADD COLUMN     "questionFr" TEXT;

-- AlterTable
ALTER TABLE "Inquiry" ADD COLUMN     "locale" TEXT NOT NULL DEFAULT 'en';

-- AlterTable
ALTER TABLE "NewsletterSubscriber" ADD COLUMN     "locale" TEXT NOT NULL DEFAULT 'en';

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "deliverablesFr" TEXT,
ADD COLUMN     "locationFr" TEXT,
ADD COLUMN     "objectivesFr" TEXT,
ADD COLUMN     "resultsFr" TEXT,
ADD COLUMN     "roleFr" TEXT,
ADD COLUMN     "summaryFr" TEXT,
ADD COLUMN     "titleFr" TEXT;

-- AlterTable
ALTER TABLE "TeamMember" ADD COLUMN     "bioFr" TEXT,
ADD COLUMN     "roleFr" TEXT;

-- AlterTable
ALTER TABLE "Testimonial" ADD COLUMN     "authorRoleFr" TEXT,
ADD COLUMN     "quoteFr" TEXT;
