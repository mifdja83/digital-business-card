const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

const queries = [
  `CREATE TABLE "Profile" ("id" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT, CONSTRAINT "Profile_pkey" PRIMARY KEY ("id"));`,
  `CREATE TABLE "Skill" ("id" TEXT NOT NULL, "name" TEXT NOT NULL, "profileId" TEXT NOT NULL, CONSTRAINT "Skill_pkey" PRIMARY KEY ("id"));`,
  `CREATE TABLE "Experience" ("id" TEXT NOT NULL, "company" TEXT NOT NULL, "position" TEXT NOT NULL, "period" TEXT, "achievements" TEXT[], "profileId" TEXT NOT NULL, CONSTRAINT "Experience_pkey" PRIMARY KEY ("id"));`,
  `CREATE TABLE "Project" ("id" TEXT NOT NULL, "name" TEXT NOT NULL, "description" TEXT, "url" TEXT, "profileId" TEXT NOT NULL, CONSTRAINT "Project_pkey" PRIMARY KEY ("id"));`,
  `CREATE TABLE "Link" ("id" TEXT NOT NULL, "type" TEXT NOT NULL, "url" TEXT NOT NULL, "profileId" TEXT NOT NULL, CONSTRAINT "Link_pkey" PRIMARY KEY ("id"));`,
  `ALTER TABLE "Skill" ADD CONSTRAINT "Skill_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;`,
  `ALTER TABLE "Experience" ADD CONSTRAINT "Experience_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;`,
  `ALTER TABLE "Project" ADD CONSTRAINT "Project_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;`,
  `ALTER TABLE "Link" ADD CONSTRAINT "Link_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "Profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;`
];

async function main() {
  for (const q of queries) {
    await p.$executeRawUnsafe(q);
  }
  console.log('✅ Структура базы успешно воссоздана через Node.js!');
}

main().catch(console.error).finally(() => p.$disconnect());
