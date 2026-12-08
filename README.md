# Universal Market Uz — boshlang‘ich sayt

Bu loyiha Universal Market Uz uchun oddiy, telefon va kompyuterga mos sayt hamda Telegram bot orqali mahsulot boshqarishning boshlang‘ich versiyasidir.

## Papkalar
- `public/index.html` — sayt ko‘rinishi
- `server.js` — sayt serveri va Telegram bot
- `data/products.json` — mahsulotlar
- `data/settings.json` — boshlang‘ich sozlamalar

## Ishga tushirish
1. Kompyuterda Node.js 18 yoki yangiroq versiyasini o‘rnating.
2. Terminalda loyiha papkasiga kiring va `npm install` bajaring.
3. Telegramda `@BotFather` orqali bot yarating va token oling. Tokenni hech kimga yubormang.
4. Telegramdagi o‘z raqamingiz/akkauntingiz ID sini ishonchli usul bilan aniqlang.
5. Server muhit o‘zgaruvchilarini belgilang:
   - `BOT_TOKEN` = BotFather bergan token
   - `ADMIN_ID` = sizning Telegram numeric user ID raqamingiz
6. `npm start` bilan ishga tushiring.
7. Sayt `http://localhost:3000` manzilida ochiladi.

## Telegram boshqaruvi
Botga `/start` yuboring. Buyruqlar:
- `/list` — mahsulotlar ro‘yxati
- `/add Nomi | Tavsif | Narxi | Emoji` — mahsulot qo‘shish
- `/del ID` — mahsulotni o‘chirish

Misol:
`/add Quloqchin | Simsiz quloqchin | 150 000 so‘m | 🎧`

## Internetga chiqarish va domen
Saytni doimiy ishlaydigan Node.js hostingga joylashtirish kerak. Hostingda `BOT_TOKEN` va `ADMIN_ID` ni Environment Variables sifatida kiriting. So‘ng domen `universalmarcet.link` ni sotib olib, hosting ko‘rsatgan DNS yozuvlariga ulang.

Domen mavjudligi tekshirilmagan va ro‘yxatdan o‘tkazilmagan. `.link` domenini domen registratoridan alohida sotib olish kerak.

## Xavfsizlik
- Bot tokenini chatga, ommaviy kanalga yoki GitHub kabi ochiq joyga joylamang.
- `ADMIN_ID` ni boshqa odamga bermang.
- Hozircha bu starter loyiha: real buyurtma/to‘lov, mijoz ma’lumotlari yoki karta ma’lumotlarini yig‘ish funksiyasi yo‘q.
- Hostingga chiqarishdan oldin zaxira nusxa va HTTPS sozlamalarini yoqing.
