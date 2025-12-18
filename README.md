# Назва проєкту

## Опис проєкту
[Оновлений опис з урахуванням нового функціоналу]

## Функціональність
- ✅ Система аутентифікації (JWT)
- ✅ Protected Routes
- ✅ CRUD операції для всіх сутностей
- ✅ Валідація форм (React Hook Form + Zod)
- ✅ Управління станом (Zustand)
- ✅ Toast сповіщення
- ✅ Пошук та фільтрація
- ✅ Skeleton loaders

## Технології
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v6
- Axios
- React Hook Form
- Zod
- Zustand
- React Hot Toast

## API Endpoints
Опис основних endpoint-ів backend API, з якими взаємодіє frontend.

## Встановлення та запуск

### Вимоги
- Node.js 18+
- Backend сервер запущений на localhost:3000

### Інструкції
\`\`\`bash
# Клонування репозиторію
git clone [URL репозиторію]

# Встановлення залежностей
npm install

# Налаштування .env
cp .env.example .env
# Встановити VITE_API_URL=http://localhost:3000/api

# Запуск у режимі розробки
npm run dev
\`\`\`

## Структура проєкту
\`\`\`
src/
├── components/
│   ├── common/        # Базові UI компоненти
│   ├── layout/        # Layout компоненти
│   └── ProtectedRoute.tsx
├── pages/             # Сторінки застосунку
├── services/          # API сервіси
├── stores/            # Zustand stores
├── schemas/           # Zod валідаційні схеми
├── types/             # TypeScript типи
└── hooks/             # Кастомні hooks
\`\`\`

## Скріншоти
[Додати скріншоти: login, dashboard, список користувачів, форма створення]

## Використання

### Аутентифікація
\`\`\`
Email: demo@example.com
Password: password123
\`\`\`

## Автор
[Ваше ім'я, група]