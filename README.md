# AI-Агент: Управление оборотным капиталом

MVP прототип мобильного PWA-приложения — проактивный AI-агент для CEO B2B-компаний. Анализирует оборотный капитал, выявляет финансовые узкие места и предлагает готовые управленческие решения.

## Стек технологий

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4** + shadcn/ui
- **NextAuth.js** (Google OAuth)
- **Zustand** (состояние + localStorage-персистенция)
- **Lucide React** (иконки)
- **PWA** (Service Worker, manifest.json)

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка переменных окружения

Создайте файл `.env.local` в корне проекта:

```env
GOOGLE_CLIENT_ID=ваш-google-client-id
GOOGLE_CLIENT_SECRET=ваш-google-client-secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=ваш-секрет
```

**Получение Google OAuth credentials:**

1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте проект или выберите существующий
3. APIs & Services → Credentials → Create Credentials → OAuth client ID
4. Application type: Web application
5. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
6. Скопируйте Client ID и Client Secret в `.env.local`

**Генерация NEXTAUTH_SECRET:**

```bash
openssl rand -base64 32
```

### 3. Запуск

```bash
npm run dev
```

Приложение будет доступно по адресу [http://localhost:3000](http://localhost:3000).

## Экраны

1. **Login** — авторизация через Google
2. **Onboarding** — карусель с описанием продукта (показывается один раз)
3. **Диагностика** — имитация загрузки данных из 1С
4. **Входящие (Inbox)** — лента выявленных AI-агентом проблем
5. **Мои задачи** — управление статусами задач (Новые / В работе / Решены / Зависли)

## Деплой на Vercel

```bash
npm run build   # проверить, что сборка проходит
vercel           # деплой
```

Не забудьте добавить переменные окружения в настройках проекта на Vercel (Settings → Environment Variables).

## Структура проекта

```
src/
├── app/
│   ├── api/auth/[...nextauth]/   # NextAuth API route
│   ├── dashboard/                 # Главный экран приложения
│   ├── globals.css                # Глобальные стили + shadcn тема
│   ├── layout.tsx                 # Root layout с провайдерами
│   └── page.tsx                   # Login page
├── components/
│   ├── ui/                        # shadcn/ui компоненты
│   ├── AppShell.tsx               # Основная оболочка приложения
│   ├── AuthProvider.tsx           # SessionProvider обертка
│   ├── BottomNav.tsx              # Нижняя навигация
│   ├── DiagnosticsLoader.tsx      # Экран загрузки диагностики
│   ├── InboxFeed.tsx              # Лента входящих проблем
│   ├── LoginScreen.tsx            # Экран авторизации
│   ├── Onboarding.tsx             # Онбординг-карусель
│   ├── ServiceWorkerRegistrar.tsx # Регистрация SW
│   └── TaskCard.tsx               # Карточка задачи
│   └── TaskManager.tsx            # Управление задачами (табы)
├── data/
│   └── mockData.ts                # Моковые данные
├── lib/
│   ├── auth.ts                    # NextAuth конфигурация
│   └── utils.ts                   # Утилиты (cn)
├── store/
│   └── useTaskStore.ts            # Zustand store
└── types/
    └── index.ts                   # TypeScript типы
```
