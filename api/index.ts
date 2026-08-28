const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

// Главная страница - красивая визитка
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Цифровая визитка — Михаил Федоров</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background: #1e293b; padding: 2.5rem; border-radius: 1rem; box-shadow: 0 10px 25px rgba(0,0,0,0.3); max-width: 450px; width: 100%; text-align: center; border: 1px solid #334155; }
        h1 { margin-bottom: 0.5rem; color: #38bdf8; }
        p { color: #94a3b8; margin-bottom: 1.5rem; }
        .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; justify-content: center; margin-bottom: 1.5rem; }
        .skill { background: #334155; padding: 0.4rem 0.8rem; border-radius: 2rem; font-size: 0.85rem; color: #e2e8f0; }
        .links a { display: block; background: #0284c7; color: white; text-decoration: none; padding: 0.75rem; border-radius: 0.5rem; margin-top: 0.75rem; font-weight: 500; transition: background 0.2s; }
        .links a:hover { background: #0369a1; }
    </style>
</head>
<body>
    <div class="card">
        <h1>Михаил Федоров</h1>
        <p>Системный администратор / DevOps / Сетевой инженер</p>
        <div class="skills">
            <span class="skill">Linux / ESXi</span>
            <span class="skill">MikroTik RouterOS</span>
            <span class="skill">MS SQL / PostgreSQL</span>
            <span class="skill">Docker / Node.js</span>
        </div>
        <div class="links">
            <a href="https://github.com/mifdja83" target="_blank">GitHub Профиль</a>
            <a href="https://t.me" target="_blank">Telegram Связь</a>
        </div>
    </div>
</body>
</html>`);
});

// API эндпоинт для проверки данных из базы
app.get('/api/profile', async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst({
      include: { skills: true, links: true }
    });
    res.json(profile || { message: "Профиль не найден" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = app;
