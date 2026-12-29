# Nails by Nasichka — сайт курсу «Манікюр з нуля»

Статичний сайт для GitHub Pages: HTML, CSS і трохи JavaScript, без збірки. Мови: PL, UA, EN (перемикач у шапці, мова за замовчуванням береться з браузера).

## Файли

- `index.html`, `ua/index.html`, `en/index.html` — готові сторінки PL/UA/EN. **Не редагуються вручну**: їх збирає `tools/build.mjs`.
- `tools/template.html` — розмітка й стилі сторінки (дизайн Atelier), спільні для всіх мов.
- `tools/build.mjs` — збирає три сторінки з уже вписаним текстом (для Google), розмітку schema.org і `sitemap.xml`.
- `assets/content.js` — **увесь текст, програма курсу, ціни, посилання й фото** трьома мовами. Щоб щось змінити на сайті, правиться тільки цей файл.
- `img/` — фото. Сайт спершу шукає фото тут, а якщо файлу немає, бере його з Google Photos.
- `download-photos.sh` — скачує всі фото з Google Photos у `img/`.
- `favicon.svg` — іконка вкладки.
- `.nojekyll` — щоб GitHub Pages віддавав файли як є.

## Фото

Запусти в Терміналі з цієї папки:

```
bash download-photos.sh
```

Після цього папку `img/` треба завантажити в репозиторій. Тоді сайт не залежатиме від альбомів Google Photos, і фото відкриватимуться швидше.

## Публікація

1. Репозиторій на GitHub: `nails-by-nasichka/nails-by-nasichka.github.io` (публічний).
2. Settings → Pages → Source: «Deploy from a branch», гілка `main`, папка `/ (root)`.
3. Адреса сайту: https://nails-by-nasichka.github.io

## Збірка

Після будь-якої зміни в `assets/content.js` або `tools/template.html` запусти з кореня репозиторію:

```
node tools/build.mjs
```

(потрібен Node.js і Playwright: `npm i -g playwright && npx playwright install chromium`). Скрипт оновить `index.html`, `ua/index.html`, `en/index.html` і `sitemap.xml`. Якщо забути, відвідувачі все одно побачать нові тексти (їх підставляє content.js), але в HTML для Google залишиться стара версія. Заголовок вкладки й опис для Google задаються в `content.js` полями `title`, `desc`, `ogTitle`, `ogDesc`.

## Як поміняти текст

Відкрий `assets/content.js`. Тексти лежать у блоці `t:` окремо для `pl`, `ua` і `en`. Ціни задані в блоці `services:` у форматі `[польська назва, українська, англійська, хвилини, ціна в zł]`.
