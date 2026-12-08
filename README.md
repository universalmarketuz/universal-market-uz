# Universal Market Uz

Universal Market Uz uchun telefon va kompyuterga mos katalog sayti hamda Telegram orqali mahsulot boshqarish uchun boshlang‘ich Node.js loyiha.

## GitHub’ga yuklash
ZIP’ni ichidagi fayllarni ochib, papka ichidagi **fayllar va papkalarni** repository ildiziga yuklang. ZIP faylining o‘zini yuklash yetarli emas. Tuzilma quyidagicha bo‘lishi kerak:

```
public/index.html
data/products.json
data/settings.json
package.json
server.js
render.yaml
README.md
```

## Render’da ishga tushirish
1. GitHub repository’ni Render’ga ulang.
2. Render Blueprint orqali `render.yaml` ni tanlang yoki Web Service yarating.
3. Build command: `npm install`; Start command: `npm start`.
4. Environment Variables bo‘limida `ADMIN_ID` va `BOT_TOKEN` ni kiriting. Tokenni GitHub’ga yoki chatga joylamang.
5. Deploy tugagach, Render bergan `onrender.com` manzilini oching.

## Telegram bot
BotFather’dan token oling va Render’dagi `BOT_TOKEN` ga kiriting. `ADMIN_ID` ga admin Telegram akkauntining raqamli ID sini kiriting. Bot buyruqlari: `/start`, `/list`, `/add Nomi | Tavsif | Narxi | Emoji`, `/del ID`, `/contact https://t.me/username`.

## Muhim eslatmalar
- Render’ning bepul rejasi uxlab qolishi mumkin; birinchi ochilish sekinroq bo‘lishi mumkin.
- Bepul xizmatdagi lokal JSON fayllarga kiritilgan o‘zgarishlar qayta deploy yoki restartdan keyin saqlanmasligi mumkin. Doimiy mahsulot/admin ma’lumotlari uchun persistent disk yoki tashqi ma’lumotlar bazasi kerak bo‘ladi.
- `universalmarcet.link` domeni hali ro‘yxatdan o‘tkazilgan deb hisoblanmaydi. Avval domenni sotib olib, keyin Render ko‘rsatgan DNS yozuvlarini kiritish kerak.
- Bu boshlang‘ich katalog; onlayn to‘lov va buyurtma qabul qilish hozircha yo‘q.
