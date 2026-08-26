import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.profile.deleteMany();

  await prisma.profile.create({
    data: {
      id: 'main',
      name: 'Михаил Фёдоров',
      description: 'Инженер сетевой и серверной инфраструктуры / Системный администратор',
      links: {
        create: [
          { type: 'GitHub', url: 'https://github.com/mifdja83' },
          { type: 'Telegram', url: 'https://t.me/Mihaalych' },
        ],
      },
      skills: {
        create: [
          { name: 'MikroTik / RouterOS / CAPsMAN' },
          { name: 'Cisco / VLAN / Routing / Switching' },
          { name: 'VMware ESXi / Proxmox VE' },
          { name: 'Linux (Debian / Astra) / Windows Server' },
          { name: 'VPN (IPsec / L2TP / WireGuard)' },
          { name: 'Zabbix / Infrastructure Monitoring' },
          { name: 'Docker / Docker Compose' },
          { name: '1C / MS SQL / PostgreSQL' },
        ],
      },
      experience: {
        create: [
          {
            company: 'МЕРТА',
            position: 'Инфраструктурный инженер',
            period: '2023 — Настоящее время',
            achievements: [
              'Аудит и централизованное управление инфраструктурой 7+ объектов',
              'Миграция и реструктуризация сетевого адресного пространства',
              'Развертывание отказоустойчивых VPN-туннелей (IPsec/L2TP) между филиалами',
              'Внедрение систем видеонаблюдения (CCTV), СКУД и мониторинга Zabbix',
            ],
          },
          {
            company: 'Корпоративный сектор',
            position: 'Системный администратор',
            period: '2020 — 2023',
            achievements: [
              'Администрирование виртуальной среды VMware ESXi и бэкапов Veeam',
              'Настройка и поддержка серверов 1С:Предприятие и MS SQL Server',
              'Автоматизация рутинных задач с помощью PowerShell и Bash',
            ],
          },
        ],
      },
      projects: {
        create: [
          {
            name: 'Digital Business Card API',
            description: 'GraphQL API карточки специалиста на NestJS, Prisma и PostgreSQL в Docker',
            url: 'https://github.com/mifdja83/digital-business-card',
          },
          {
            name: 'Multi-Site Network Automation',
            description: 'Скрипты автоматизации и мониторинга распределенной сети MikroTik',
            url: 'https://github.com/mifdja83',
          },
        ],
      },
    },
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
