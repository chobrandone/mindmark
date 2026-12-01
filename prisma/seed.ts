import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultFaqs } from "../src/content/site";
import { frContent } from "../src/content/site.fr";
import { starterPackages } from "./packages-data";

const prisma = new PrismaClient();

async function main() {
  // 1. First admin account (from .env). Skipped if no password is set.
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
    await prisma.adminUser.upsert({
      where: { email },
      create: { email, name: "Administrator", passwordHash: await bcrypt.hash(password, 12), role: "ADMIN" },
      update: {},
    });
    console.log(`Admin account ready: ${email}`);
  }

  // 2. FAQs from the approved content (only if none exist yet).
  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({ data: defaultFaqs.map((f, i) => ({ ...f, sortOrder: i })) });
    console.log("Seeded FAQs");
  }
  // Add French translations to the default FAQs where missing (matched by English question).
  for (const [i, f] of defaultFaqs.entries()) {
    const fr = frContent.defaultFaqs[i];
    await prisma.faq.updateMany({ where: { question: f.question, questionFr: null }, data: { questionFr: fr.question, answerFr: fr.answer } });
  }

  // 3. The one initiative named in the approved content — clearly labelled as PROPOSED.
  await prisma.project.upsert({
    where: { slug: "africa-europe-americas-diaspora-forum" },
    create: {
      slug: "africa-europe-americas-diaspora-forum",
      title: "Africa–Europe–Americas Diaspora Business & Connections Forum",
      division: "DIASPORA",
      status: "PROPOSED",
      location: "Africa · Europe · The Americas",
      summary:
        "A proposed platform for diaspora entrepreneurs, business leaders, professionals, corporations, and institutions to network, exchange knowledge, and develop partnerships. Details and dates to be announced when confirmed.",
      objectives:
        "Connect diaspora entrepreneurs, professionals, corporations, and institutions across three continents; promote entrepreneurship, collaboration, and knowledge exchange; create a foundation for long-term partnerships.",
      role: "Concept owner and convener (proposed).",
      deliverables: "To be confirmed.",
      results: null,
      imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80",
      published: true,
      featured: true,
    },
    update: {},
  });
  // French version of the proposed initiative (only fills empty fields).
  await prisma.project.updateMany({
    where: { slug: "africa-europe-americas-diaspora-forum", titleFr: null },
    data: {
      titleFr: "Forum Afrique–Europe–Amériques des affaires et des connexions de la diaspora",
      locationFr: "Afrique · Europe · Amériques",
      summaryFr: "Une plateforme proposée permettant aux entrepreneurs de la diaspora, dirigeants, professionnels, entreprises et institutions de se rencontrer, d’échanger des connaissances et de développer des partenariats. Détails et dates communiqués dès leur confirmation.",
      objectivesFr: "Connecter les entrepreneurs, professionnels, entreprises et institutions de la diaspora sur trois continents ; favoriser l’entrepreneuriat, la collaboration et le partage de connaissances ; poser les bases de partenariats durables.",
      roleFr: "Initiateur du concept et organisateur (proposé).",
      deliverablesFr: "À confirmer.",
    },
  });
  console.log("Seeded proposed signature initiative");

  // 4. Starter service packages (only when the table is empty, so admin edits are never overwritten).
  if ((await prisma.servicePackage.count()) === 0) {
    await prisma.servicePackage.createMany({
      data: starterPackages.map((p, i) => ({
        division: p.division, kind: p.kind, highlighted: p.highlighted ?? false,
        name: p.name, nameFr: p.nameFr, summary: p.summary, summaryFr: p.summaryFr,
        features: p.features.join("\n"), featuresFr: p.featuresFr.join("\n"), sortOrder: i,
      })),
    });
    console.log(`Seeded ${starterPackages.length} service packages`);
  }

  // 5. Default consultation availability.
  await prisma.bookingSettings.upsert({ where: { id: "default" }, create: { id: "default" }, update: {} });
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
