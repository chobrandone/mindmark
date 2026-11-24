// Create or reset an admin account.
// Usage: npm run admin:create -- you@company.com "Full Name"   (prompts for nothing; reads ADMIN_PASSWORD from env)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const [emailArg, nameArg] = process.argv.slice(2);
  const email = (emailArg ?? process.env.ADMIN_EMAIL ?? "").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email) throw new Error("Provide an email: npm run admin:create -- you@company.com \"Your Name\"");
  if (password.length < 12) throw new Error("Set ADMIN_PASSWORD (min 12 chars) in the environment for this command.");
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.adminUser.upsert({
    where: { email },
    create: { email, name: nameArg ?? "Administrator", passwordHash },
    update: { passwordHash, ...(nameArg ? { name: nameArg } : {}) },
  });
  console.log(`Admin account saved for ${email}`);
}

main().catch((e) => { console.error(e.message); process.exit(1); }).finally(() => prisma.$disconnect());
