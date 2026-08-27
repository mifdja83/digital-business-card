import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Очищаем таблицы в правильном порядке (из-за внешних ключей)
  await prisma.$executeRawUnsafe(`DELETE FROM "Link";`);
  await prisma.$executeRawUnsafe(`DELETE FROM "Skill";`);
  await prisma.$executeRawUnsafe(`DELETE FROM "Experience";`);
  await prisma.$executeRawUnsafe(`DELETE FROM "Project";`);
  await prisma.$executeRawUnsafe(`DELETE FROM "Profile";`);

  const profileId = '11111111-1111-1111-1111-111111111111';

  // Создаем профиль
  await prisma.$executeRawUnsafe(`
    INSERT INTO "Profile" (id, name, description)
    VALUES ('${profileId}', 'Михаил Фёдоров', 'Инженер сетевой и серверной инфраструктуры / Системный администратор');
  `);

  // Ссылки
  await prisma.$executeRawUnsafe(`
    INSERT INTO "Link" (id, type, url, "profileId") VALUES
    (gen_random_uuid(), 'GitHub', 'https://github.com/mifdja83', '${profileId}'),
    (gen_random_uuid(), 'Telegram', 'https://t.me/your_telegram', '${profileId}');
  `);

  // Навыки
  const skills = [
    'MikroTik / RouterOS / CAPsMAN',
    'Cisco / VLAN / Routing / Switching',
    'VMware ESXi / Proxmox VE',
    'Linux (Debian / Astra) / Windows Server',
    'VPN (IPsec / L2TP / WireGuard)',
    'Zabbix / Infrastructure Monitoring',
    'Docker / Docker Compose',
    '1C / MS SQL / PostgreSQL',
  ];

  for (const skill of skills) {
    await prisma.$executeRawUnsafe(`
      INSERT INTO "Skill" (id, name, "profileId") VALUES (gen_random_uuid(), '${skill.replace(/'/g, "''")}', '${profileId}');
    `);
  }

  // Опыт работы 1
  await prisma.$executeRawUnsafe(`
    INSERT INTO "Experience" (id, company, position, period, achievements, "profileId") VALUES
    (gen_random_uuid(), 'МЕРТА', 'Инфраструктурный инженер', '2023 — Настоящее время', ARRAY[
      'Аудит и централизованное управление инфраструктурой 7+ объектов',
      'Миграция и реструктуризация сетевого адресного пространства',
      'Развертывание отказоустойчивых VPN-туннелей (IPsec/L2TP) между филиалами',
      'Внедрение систем видеонаблюдения (CCTV), СКУД и мониторинга Zabbix'
    ], '${profileId}');
  `);

  // Опыт работы 2
  await prisma.$executeRawUnsafe(`
    INSERT INTO "Experience" (id, company, position, period, achievements, "profileId") VALUES
    (gen_random_uuid(), 'Корпоративный сектор', 'Системный администратор', '2020 — 2023', ARRAY[
      'Администрирование виртуальной среды VMware ESXi и бэкапов Veeam',
      'Настройка и поддержка серверов 1С:Предприятие и MS SQL Server',
      'Автоматизация рутинных задач с помощью PowerShell и Bash'
    ], '${profileId}');
  `);

  // Проекты
  await prisma.$executeRawUnsafe(`
    INSERT INTO "Project" (id, name, description, url, "profileId") VALUES
    (gen_random_uuid(), 'Digital Business Card API', 'GraphQL API карточки специалиста на NestJS, Prisma и PostgreSQL в Docker', 'https://github.com/mifdja83/digital-business-card', '${profileId}'),
    (gen_random_uuid(), 'Multi-Site Network Automation', 'Скрипты автоматизации и мониторинга распределенной сети MikroTik', 'https://github.com/mifdja83', '${profileId}');
  `);

  console.log('Database seeded successfully via raw SQL.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
