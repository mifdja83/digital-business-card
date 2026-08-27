import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.profile.deleteMany();

  const profile = await prisma.profile.create({
    data: {
      name: 'Михаил Фёдоров',
      description: 'Инженер сетевой и серверной инфраструктуры / Системный администратор',
    },
  });

  await prisma.link.createMany({
    data: [
      { type: 'GitHub', url: 'https://github.com/mifdja83', profileId: profile.id },
      { type: 'Telegram', url: 'https://t.me/your_telegram', profileId: profile.id },
    ],
  });

  await prisma.skill.createMany({
    data: [
      { name: 'MikroTik / RouterOS / CAPsMAN', profileId: profile.id },
      { name: 'Cisco / VLAN / Routing / Switching', profileId: profile.id },
      { name: 'VMware ESXi / Proxmox VE', profileId: profile.id },
      { name: 'Linux (Debian / Astra) / Windows Server', profileId: profile.id },
      { name: 'VPN (IPsec / L2TP / WireGuard)', profileId: profile.id },
      { name: 'Zabbix / Infrastructure Monitoring', profileId: profile.id },
      { name: 'Docker / Docker Compose', profileId: profile.id },
      { name: '1C / MS SQL / PostgreSQL', profileId: profile.id },
    ],
  });

  await prisma.experience.create({
    data: {
      company: 'МЕРТА',
      position: 'Инфраструктурный инженер',
      period: '2023 — Настоящее время',
      achievements: [
        'Аудит и централизованное управление инфраструктурой 7+ объектов',
        'Миграция и реструктуризация сетевого адресного пространства',
        'Развертывание отказоустойчивых VPN-туннелей (IPsec/L2TP) между филиалами',
        'Внедрение систем видеонаблюдения (CCTV), СКУД и мониторинга Zabbix',
      ],
      profileId: profile.id,
    },
  });

  await prisma.experience.create({
    data: {
      company: 'Корпоративный сектор',
      position: 'Системный администратор',
      period: '2020 — 2023',
      achievements: [
        'Администрирование виртуальной среды VMware ESXi и бэкапов Veeam',
        'Настройка и поддержка серверов 1С:Предприятие и MS SQL Server',
        'Автоматизация рутинных задач с помощью PowerShell и Bash',
      ],
      profileId: profile.id,
    },
  });

  await prisma.project.createMany({
    data: [
      {
        name: 'Digital Business Card API',
        description: 'GraphQL API карточки специалиста на NestJS, Prisma и PostgreSQL в Docker',
        url: 'https://github.com/mifdja83/digital-business-card',
        profileId: profile.id,
      },
      {
        name: 'Multi-Site Network Automation',
        description: 'Скрипты автоматизации и мониторинга распределенной сети MikroTik',
        url: 'https://github.com/mifdja83',
        profileId: profile.id,
      },
    ],
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
