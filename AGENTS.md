<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Правила работы с VetMap

VetMap помогает владельцу питомца найти ветклинику на карте и записаться к ветеринару. Границы MVP описаны в [PRODUCT.md](PRODUCT.md). Команды запуска и проверок находятся в [README.md](README.md).

Стек: Node.js 24 LTS, Next.js 16 (App Router), React 19, TypeScript 5.9, Tailwind CSS 4. Точные версии зафиксированы в `package-lock.json`.

## Работа над изменениями

- Сверяй изменения с основным сценарием из PRODUCT.md. Для новой фичи зафиксируй критерий приёмки и план в `docs/specs/`.
- Перед завершением проверь изменённый сценарий, просмотри diff и укажи результаты проверок. Важные решения фиксируй в `DECISIONS.md`.
- Один коммит — одно законченное изменение. Формат заголовка — `feat: …`, `fix: …`, `refactor: …` или `docs: …`. В теле укажи, зачем внесена правка. Коммиты и push выполняй только по явной просьбе.

## Запреты

- Не устанавливать новые пакеты без одобрения. Добавление зависимости должно быть видно в `package.json` и `package-lock.json`.
- Не менять схему базы без файла миграции в `supabase/migrations/`.
- Не раскрывать имена и телефоны владельцев или клички питомцев в публичных ответах API карты и расписания. Эти маршруты возвращают только сведения о клиниках, ветеринарах и свободных окнах.
