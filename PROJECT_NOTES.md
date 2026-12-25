# Maranello
1. Архитектура. Next App Router, статические маршруты / и /models/[slug]. Общие данные в app/cars.ts. Язык RU. Авторская витрина трёх поколений Ferrari V8. Студийные постеры и ленивый WebGL для 458 Italia. Локальные ассеты.
2. Showroom.tsx объединяет навигацию, слайдер, каталог, таблицу, технологии, dialog галереи и контакты. Локальные WebP, Manrope, Tailwind 4. pnpm dev / build / start.
3. Studio.tsx — GLTFLoader + локальный Draco, RoomEnvironment, OrbitControls, рендер по запросу. Модель vicent091036 из three.js examples, только 458. Перед публикацией проверить права на модель и логотип Simple Icons.
4. GSAP ScrollTrigger для параллакса и появления секций, CSS для смены постеров и микропереходов. prefers-reduced-motion.
5. Адаптивный постер, меню, зоны касания и мобильные сетки.
6. Production build и strict TypeScript прошли. Встроенный браузер, desktop и 390×844 — проверены слайдер, меню, переход на 488, галерея, WebGL, смена цвета и поворот. Safari и Firefox отдельно не тестировались.
Уточнение к п. 3. В three.js/examples/webgl_materials_car.html модель названа Italia, но геометрия открытая. В сцене она подписана 458 Spider. Обложки — ИИ-визуализации, 488 и F8 без WebGL. Контакты Ferrari, карта Google Maps. Сервер production на http://127.0.0.1:3000 (pnpm start). Для разработки на другом порту — pnpm dev -p 3001, перед пересборкой остановить production.
7. Подготовка к GitHub. Основной репозиторий в корне рядом с package.json, ветка main. Вложенный репозиторий car website сохранён локально и исключён через .gitignore. README.md содержит инструкции запуска. Проверена сборка из чистой копии файлов Git с pnpm install --offline --frozen-lockfile и pnpm build.
8. Основной домен https://ferrari-yhab.vercel.app задан в app/site.ts. Локально проверены production build, robots.txt, sitemap.xml и canonical четырёх страниц. Изменения SEO ещё не отправлены на GitHub. Не включать в коммит вложенные репозитории.
