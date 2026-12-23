# Ofis mebellari

Ofis mebellari uchun React + Vite asosida tayyorlangan frontend loyiha.

## Texnologiyalar
- React 19
- Vite 7
- React Router
- Tailwind CSS 4
- Swiper

## Ishga tushirish
Node.js LTS o‘rnatilgan bo‘lishi kerak.

```bash
npm install
npm run dev
```

Brauzerda Vite ko‘rsatgan lokal manzilni oching (odatda `http://localhost:5173`).

## Production build
```bash
npm run build
npm run preview
```

Build natijasi `dist/` papkasiga yoziladi. `dist/` va `node_modules/` GitHub'ga yuklanmaydi.

## Papkalar tuzilmasi
```text
ofis-mebellar/
├── public/
│   ├── fonts/          # Formular shriftlari
│   ├── img/            # Sayt rasmlari
│   └── svg/            # SVG ikonka va logotiplar
├── src/
│   ├── components/     # Qayta ishlatiladigan UI komponentlar
│   ├── data/           # Katalog va statik ma'lumotlar
│   ├── pages/          # Sahifalar
│   ├── styles/         # Global CSS va Tailwind
│   └── main.jsx        # Ilova kirish nuqtasi
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Eslatma
Savat va buyurtma oynasi hozircha frontend demo holatida ishlaydi; buyurtma serverga yuborilmaydi.
