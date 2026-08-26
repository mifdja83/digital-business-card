import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const githubUrl = process.env.PROFILE_GITHUB_URL || null;
const linkedinUrl = process.env.PROFILE_LINKEDIN_URL || null;

/**
 * The card has one canonical profile identified by slug="main".
 * Nested collections are replaced during seed so repeated container
 * starts stay deterministic and never accumulate duplicates.
 */
async function main() {
  const skills = [
    { name: 'Windows Server / Active Directory' },
    { name: 'Linux (Debian / Astra)' },
    { name: 'MikroTik / RouterOS / CAPsMAN' },
    { name: 'Cisco / VLAN / routing / switching' },
    { name: 'VPN / IPsec / L2TP / WireGuard' },
    { name: 'Wi-Fi / RF diagnostics' },
    { name: 'VMware / ESXi / Proxmox' },
    { name: 'Veeam / backup infrastructure' },
    { name: 'QNAP / iSCSI' },
    { name: 'Zabbix / infrastructure monitoring' },
    { name: 'Docker / Docker Compose' },
    { name: 'PowerShell / Bash automation' },
    { name: 'TypeScript / Node.js / NestJS' },
    { name: 'GraphQL / Prisma / PostgreSQL' },
    { name: '1С / iiko / СКУД / CCTV infrastructure' },
  ];

  const experience = [
    {
      company: 'МЕРТА',
      position: 'Инфраструктурный инженер',
      period: 'Апрель 2026 — настоящее время',
      sortOrder: 1,
      achievements: [
        'Провожу технический аудит и восстановление распределённой IT-инфраструктуры 7 гостиничных объектов.',
        'Разбираю межобъектную связность, VPN, маршрутизацию и сетевые конфликты, включая пересечения старых адресных пространств при объединении площадок.',
        'Участвовал в миграции центральной площадки с 192.168.0.0/24 на 10.20.0.0/24: DHCP, адреса серверов, контроль сервисов и сохранение удалённого доступа.',
        'Прорабатываю сегментацию пользовательской, CCTV и СКУД-инфраструктуры с использованием VLAN и MikroTik.',
        'Настраивал и диагностировал MikroTik CAPsMAN: точки доступа, радиоканалы, клиентские ограничения и проблемы подключения пользователей.',
        'Развиваю мониторинг на базе Zabbix и сопровождаю резервное копирование инфраструктуры.',
        'Работал с VMware/ESXi, Proxmox и QNAP/iSCSI при построении и восстановлении серверной инфраструктуры.',
        'Подготовил структурированную документацию по инфраструктуре и сетевую схему объёмом более 70 страниц.',
      ],
    },
    {
      company: 'Предыдущий опыт',
      position: 'Системный администратор / инженер инфраструктуры',
      period: 'Ранее',
      sortOrder: 2,
      achievements: [
        'Эксплуатация Windows Server, Active Directory и Linux-серверов.',
        'Проектирование и сопровождение сетей: VLAN, VPN, маршрутизация, Wi-Fi, MikroTik и Cisco.',
        'Администрирование виртуализации VMware/ESXi и Proxmox, систем резервного копирования и хранения.',
        'Автоматизация повторяющихся административных операций PowerShell и Bash-скриптами.',
        'Поддержка прикладной инфраструктуры 1С, iiko, СКУД и CCTV.',
      ],
    },
  ];

  const projects = [
    {
      name: 'MERTA — аудит и восстановление распределённой инфраструктуры',
      description:
        'Аудит 7 объектов: сетевое оборудование, серверы, VPN, адресные планы, мониторинг, резервное копирование и документация. Цель — получить управляемую и документированную инфраструктуру после предыдущих изменений и инцидентов.',
      sortOrder: 1,
    },
    {
      name: 'MERTA — миграция центральной сети на 10.20.0.0/24',
      description:
        'Поэтапная миграция центральной площадки со старой подсети 192.168.0.0/24 на 10.20.0.0/24 с переносом DHCP и серверов, проверкой зависимостей и контролем удалённого доступа.',
      sortOrder: 2,
    },
    {
      name: 'MERTA — VPN, маршрутизация и устранение конфликтов адресации',
      description:
        'Диагностика L2TP/IPsec-связности между объектами, разбор маршрутов и пересечений подсетей при объединении гостиничных площадок.',
      sortOrder: 3,
    },
    {
      name: 'MERTA — Wi-Fi, CAPsMAN и сегментация сети',
      description:
        'Диагностика Wi-Fi, радиоканалов и клиентских подключений в CAPsMAN, а также проектирование VLAN-сегментов для пользователей, видеонаблюдения и СКУД.',
      sortOrder: 4,
    },
    {
      name: 'AD-Manager & Deployment Toolkit',
      description:
        'Внутренний PowerShell-инструментарий для централизованного и аудируемого управления Active Directory, группами, настройками и административными операциями.',
      sortOrder: 5,
    },
    {
      name: 'Digital Business Card API',
      description:
        'Backend-приложение этой визитки: TypeScript, Node.js, NestJS, GraphQL, Prisma и PostgreSQL, Docker Compose, миграции и идемпотентный seed.',
      sortOrder: 6,
    },
  ];

  const profileData = {
    name: 'Михаил Фёдоров',
    description:
      'Infrastructure / Systems Engineer с 20-летним практическим опытом эксплуатации и развития IT-инфраструктуры. Сети и серверы, виртуализация, Windows/Linux, мониторинг, резервное копирование, автоматизация и troubleshooting. Отдельно развиваю backend-направление на TypeScript/Node.js.',
    githubUrl,
    linkedinUrl,
  };

  await prisma.profile.upsert({
    where: { slug: 'main' },
    update: {
      ...profileData,
      skills: { deleteMany: {}, create: skills },
      experience: { deleteMany: {}, create: experience },
      projects: { deleteMany: {}, create: projects },
    },
    create: {
      slug: 'main',
      ...profileData,
      skills: { create: skills },
      experience: { create: experience },
      projects: { create: projects },
    },
  });

  console.log('Seed completed (upserted profile "main").');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
