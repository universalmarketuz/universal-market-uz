const express = require('express');
const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, 'data', 'products.json');
const SETTINGS = path.join(__dirname, 'data', 'settings.json');
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}
function writeJson(file, value) { fs.writeFileSync(file, JSON.stringify(value, null, 2)); }

app.get('/api/products', (req, res) => res.json(readJson(DATA, [])));
app.get('/api/settings', (req, res) => res.json(readJson(SETTINGS, {contactUrl:'https://t.me/'})));
app.get('/health', (req, res) => res.json({ ok: true, service: 'Universal Market Uz' }));

const token = process.env.BOT_TOKEN;
const adminId = String(process.env.ADMIN_ID || '');
if (token && adminId) {
  const bot = new TelegramBot(token, { polling: true });
  const isAdmin = msg => String(msg.from?.id) === adminId;
  bot.onText(/^\/start$/, msg => {
    if (!isAdmin(msg)) return bot.sendMessage(msg.chat.id, 'Bu bot faqat sayt administratori uchun.');
    bot.sendMessage(msg.chat.id,
      'Universal Market Uz boshqaruvi\\n\\n' +
      '/list — mahsulotlar ro‘yxati\\n' +
      '/add Nomi | Tavsif | Narxi | Emoji — mahsulot qo‘shish\\n' +
      '/del ID — mahsulotni o‘chirish\\n' +
      '/contact https://t.me/username — aloqa havolasini o‘zgartirish\\n' +
      '/help — yordam');
  });
  bot.onText(/^\/help$/, msg => {
    if (isAdmin(msg)) bot.sendMessage(msg.chat.id, '/add Nomi | Tavsif | Narxi | Emoji\\nMasalan: /add Quloqchin | Simsiz quloqchin | 150 000 so‘m | 🎧\\n/del 1');
  });
  bot.onText(/^\/list$/, msg => {
    if (!isAdmin(msg)) return;
    const products = readJson(DATA, []);
    bot.sendMessage(msg.chat.id, products.length ? products.map(p => `${p.id}. ${p.name} — ${p.price}`).join('\\n') : 'Mahsulotlar hozircha yo‘q.');
  });
  bot.onText(/^\/add\s+([\s\S]+)$/, (msg, match) => {
    if (!isAdmin(msg)) return;
    const parts = match[1].split('|').map(s => s.trim());
    if (parts.length < 3 || !parts[0] || !parts[1]) return bot.sendMessage(msg.chat.id, 'Format: /add Nomi | Tavsif | Narxi | Emoji');
    const products = readJson(DATA, []);
    const id = products.reduce((m, p) => Math.max(m, Number(p.id)||0), 0) + 1;
    products.push({id, name:parts[0], description:parts[1], price:parts[2], emoji:parts[3] || '🛍️'});
    writeJson(DATA, products);
    bot.sendMessage(msg.chat.id, `Mahsulot qo‘shildi. ID: ${id}`);
  });
  bot.onText(/^\/del\s+(\d+)$/, (msg, match) => {
    if (!isAdmin(msg)) return;
    const id = Number(match[1]);
    const products = readJson(DATA, []);
    const next = products.filter(p => Number(p.id) !== id);
    if (next.length === products.length) return bot.sendMessage(msg.chat.id, 'Bunday ID topilmadi.');
    writeJson(DATA, next);
    bot.sendMessage(msg.chat.id, 'Mahsulot o‘chirildi.');
  });
  bot.onText(/^\/contact\s+(https:\/\/\S+)$/, (msg, match) => {
    if (!isAdmin(msg)) return;
    writeJson(SETTINGS, {contactUrl: match[1]});
    bot.sendMessage(msg.chat.id, 'Aloqa havolasi saqlandi.');
  });
} else {
  console.log('Telegram bot ishga tushmadi: BOT_TOKEN va ADMIN_ID muhit o‘zgaruvchilarini sozlang.');
}

app.listen(PORT, () => console.log(`Universal Market Uz running on port ${PORT}`));
