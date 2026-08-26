# Digital Business Card — backend

Цифровая визитка в виде GraphQL API. NestJS 11 + Prisma 6 + PostgreSQL,
поднимается и заполняется реальными данными карточки одной командой.

## Запуск с нуля

```bash
git clone <repo-url>
cd digital-business-card

# Optional: set your real professional profile URLs before first start.
# PROFILE_GITHUB_URL=https://github.com/your-user
# PROFILE_LINKEDIN_URL=https://www.linkedin.com/in/your-user

docker compose up --build
```

Что происходит:
1. Поднимается Postgres, `app` ждёт его готовности (`depends_on:
   condition: service_healthy`).
2. Контейнер применяет закоммиченную миграцию (`prisma migrate
   deploy`) и заполняет базу данными (`prisma db seed`) — сид
   идемпотентен (`upsert` по фиксированному `slug`), повторные
   перезапуски ничего не ломают.
3. Приложение стартует на `http://localhost:3000/graphql` — это
   Apollo Sandbox, открывается прямо в браузере.

## Пример запроса

```graphql
query {
  profile {
    name
    description
    githubUrl
    linkedinUrl
    skills { name }
    experience { company position period achievements }
    projects { name description url }
  }
}
```

## Локальная разработка без Docker

```bash
npm install
cp .env.example .env      # укажите свою DATABASE_URL
npx prisma migrate deploy
npx prisma db seed
npm run start:dev
```

Если меняете `prisma/schema.prisma`, новую миграцию нужно
сгенерировать и закоммитить:

```bash
npx prisma migrate dev --name <описание изменения>
```

## Архитектура

- `src/prisma` — единственное место, знающее о Prisma
  (`PrismaService` + глобальный `PrismaModule`).
- `src/profile/profile.service.ts` — бизнес-логика и доступ к
  данным. Резолвер никогда не обращается к Prisma напрямую.
- `src/profile/profile.resolver.ts` — тонкий API-слой: один запрос
  `profile`, который отдаёт профиль сразу со всеми связями.
- `src/profile/models` — GraphQL object types (code-first, через
  декораторы `@nestjs/graphql`), отдельно от Prisma-моделей.
- `prisma/schema.prisma` + `prisma/migrations` — схема и
  версионированная миграция, применяемая при каждом старте.
- `prisma/seed.ts` — идемпотентное заполнение данными через `upsert`. Реальные GitHub/LinkedIn URL передаются через переменные `PROFILE_GITHUB_URL` и `PROFILE_LINKEDIN_URL`, поэтому в исходниках не хранится выдуманный или секретный адрес.

### Почему один `include`, а не `@ResolveField` на каждую связь

В приложении ровно один `Profile`, поэтому весь граф данных
получается одним запросом к Prisma с `include` — это проще и
дешевле, чем несколько раздельных резолверов. Отдельные
`@ResolveField` были бы оправданы, если бы связи приходили из разных
источников данных, требовали независимой авторизации или могли
запрашиваться без родителя — в этой задаче ни одного из этих условий
нет.
