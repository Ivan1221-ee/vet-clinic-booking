# VetMap

Веб-приложение для онлайн-записи в ветклинику. Владелец питомца выбирает клинику на карте, ветеринара и свободное время. Сценарий MVP описан в [PRODUCT.md](PRODUCT.md).

## Локальный запуск

Понадобятся Git и Node.js 24 LTS. Версия Node закреплена в `.nvmrc`.

```sh
git clone https://github.com/Ivan1221-ee/vet-clinic-booking.git
cd vet-clinic-booking
```

Если используете nvm, выполните в папке проекта `nvm install` и `nvm use`.

```sh
node --version
npm ci
npm run dev
```

Откройте адрес из терминала, обычно [http://localhost:3000](http://localhost:3000). Маршрут `/api/health` должен вернуть `"ok": true`. Для запуска текущей версии достаточно установить зависимости. Чтобы остановить сервер, нажмите Ctrl+C.

## Проверки

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright использует порт 3100. Chromium нужно установить перед первым браузерным прогоном. GitHub Actions запускает проверки при push и pull request.

## Структура

- `app/` — страницы и серверные маршруты Next.js.
- `components/` — компоненты интерфейса.
- `lib/` — общие функции.
- `tests/unit/` и `tests/e2e/` — модульные и браузерные тесты.
- `supabase/migrations/` — миграции базы данных.
