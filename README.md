# Maranello — коллекция Ferrari V8

Русскоязычная интерактивная выставка с каталогом 458 Italia, 488 GTB и F8 Tributo, галереей и 3D-обзором открытой версии 458.

## Локальный запуск

Проверено с Node.js 24 и pnpm 11.25.0. Из корня проекта выполните

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Откройте [localhost:3000](http://localhost:3000). Для работы 3D-обзора браузер должен поддерживать WebGL 2. Переменные окружения и внешняя база данных не требуются.

## Проверка и сборка

Остановите сервер разработки перед сборкой.

```sh
pnpm exec tsc --noEmit
pnpm build
pnpm start
```

## Структура

- `app/` — маршруты Next.js App Router, данные моделей и интерфейс React на TypeScript.
- `app/Studio.tsx` — Three.js и React Three Fiber. Сцена загружается при открытии обзора.
- `app/Showroom.tsx` и `app/style.css` — интерфейс, Tailwind CSS, GSAP и ScrollTrigger.
- `public/` — изображения, модель GLB и локальный декодер Draco.
- `pnpm-lock.yaml` — зафиксированные версии зависимостей.

## Материалы

Независимый проект. Изображения автомобилей созданы с помощью ИИ. Модель предоставлена в [примере Three.js](https://threejs.org/examples/webgl_materials_car.html), автор vicent091036. Логотип взят из [Simple Icons](https://simpleicons.org/). Декодер [Draco](https://github.com/google/draco) поставляется вместе с Three.js. Перед публичным распространением проверьте условия использования сторонних материалов и товарных знаков.
