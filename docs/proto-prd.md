


Ниже представлена итоговая постановка задачи (Prompt/ТЗ) на английском языке, адаптированная специально для AI-разработчиков (таких как Cursor, Devin или ChatGPT). Я значительно расширил блок с моковыми данными на русском языке, добавив сценарии из вашего исходного документа, чтобы лента приложения выглядела насыщенно и реалистично.

Вы можете скопировать этот текст от первого до последнего символа и передать ИИ-агенту.

***

# Technical Specification for PWA Prototype (MVP): Proactive AI-Agent for CEOs

## 1. Project Overview
We need to develop an MVP of a mobile web application (PWA) targeted at CEOs of B2B wholesale companies. The app acts as a "Proactive AI-Agent" that analyzes working capital, identifies financial bottlenecks, and suggests ready-to-use management actions. 
This prototype is intended for investor pitches and early client demonstrations. Therefore, no real backend or 3rd-party integrations are required at this stage. The entire logic should run on the client side using robust Mock Data.
**Deployment Platform:** Vercel.

## 2. Technology Stack
* **Framework:** Next.js (App Router) + React.
* **Styling:** Tailwind CSS + UI components (shadcn/ui or Radix UI for rapid development).
* **Authentication:** NextAuth.js (Provider: Google OAuth).
* **State Management:** Zustand or React Context API (Must use `localStorage` persistence so task statuses are not lost upon page reload).
* **PWA Support:** `next-pwa` (configure `manifest.json`, dummy icons, and Service Worker).

## 3. User Flow & Screens

### Screen 1: Login Screen
* Minimalistic login page.
* Title: "AI-Agent: Working Capital Management" (in Russian: *AI-Агент: Управление оборотным капиталом*).
* A single Call-to-Action: "Sign in with Google" (implemented via NextAuth).

### Screen 2: Onboarding
* Displayed only on the very first login (store a `hasSeenOnboarding` flag in `localStorage`).
* A carousel containing 3 info cards (Text in Russian):
  1. **Card 1:** "Хватит смотреть в сложные дашборды. AI-агент сам найдет проблемы в финансах."
  2. **Card 2:** "Получайте готовые решения: кому позвонить, кому дать скидку, чтобы избежать кассового разрыва."
  3. **Card 3 (CTA):** "Подключите вашу 1С:Бухгалтерию прямо сейчас для проведения бесплатной стартовой диагностики."
* Action button: "Подключить 1С и запустить диагностику" (Connect 1C and Run Diagnostics). 
* **Interaction:** Clicking the button triggers a mock loading state (3-4 seconds of skeleton loaders or a progress bar simulating data parsing), then navigates to Screen 3.

### Screen 3: Diagnostics Results (Inbox / Feed)
A feed displaying identified business issues based on Mock Data.
* **Header Title:** "Результаты стартовой диагностики" (Initial Diagnostics Results).
* Displays cards generated from the mock data.
* **Card UI Structure:**
  * Tag/Category (e.g., 🔴 Угроза ликвидности / 🟡 Мертвый неликвид).
  * Short description of the problem and key financial figures.
  * AI-generated action draft (e.g., draft of an email or an offer).
  * Button 1 (Primary): "Взять в работу" (Take into work) -> Changes status to "in_progress".
  * Button 2 (Secondary): "Отклонить" (Reject) or "Зависло" (Stuck).

### Screen 4: Task Management (Kanban / Status Tabs)
A dedicated tab or page for the CEO to track the status of AI recommendations.
Statuses (represented as Tabs or Kanban columns):
1. **Новые** (New) — recently discovered issues.
2. **В работе** (In Progress) — tasks handed over to the team.
3. **Решены** (Resolved) — successfully closed tasks.
4. **Зависли** (Stuck) — tasks with no progress.
*User must be able to manually change the status of any task from within the card (using a Select dropdown or action buttons).*

## 4. Mock Data Structure (Strictly in Russian)
Populate the initial state with the following extensive array to create the impression of a serious, high-load application.

```json[
  {
    "id": "1",
    "type": "Токсичный должник",
    "priority": "high",
    "title": "ООО «Вектор» задерживает оплату",
    "description": "Срок неоплаты по УПД №4581 превысил отсрочку по договору на 18 дней. Сумма долга: 1 250 000 руб.",
    "ai_draft": "Draft: Досудебная претензия с расчетом пени. Рекомендуется передать юристу или главному бухгалтеру для отправки клиенту вместе с актом сверки.",
    "status": "new",
    "date": "2023-10-24T08:30:00Z"
  },
  {
    "id": "2",
    "type": "Угроза ликвидности",
    "priority": "critical",
    "title": "Риск кассового разрыва через 4 дня",
    "description": "Прогноз выплат поставщикам на этой неделе (2.8 млн руб.) превышает текущий остаток на счетах и ожидаемые поступления (1.9 млн руб.). Дефицит: 900 000 руб.",
    "ai_draft": "Draft: Сгенерировано письмо лояльному поставщику (ООО «Альфа Трейд») с просьбой сдвинуть платеж на 5 дней в связи с задержкой траншей. Контрагент надежный, просрочек с нашей стороны за год не было.",
    "status": "new",
    "date": "2023-10-24T09:15:00Z"
  },
  {
    "id": "3",
    "type": "Мертвый неликвид",
    "priority": "medium",
    "title": "Замороженный капитал: Герметик PRO-500",
    "description": "Товар на сумму 840 000 руб. лежит на складе без движения более 90 дней. Остаток: 1200 шт.",
    "ai_draft": "Draft: Найдены топ-3 прошлых покупателя этого артикула. Сгенерирован WhatsApp-оффер со скидкой 15% (цена продажи выше себестоимости на 4%).",
    "status": "new",
    "date": "2023-10-23T14:20:00Z"
  },
  {
    "id": "4",
    "type": "Кит-убийца (Риск концентрации)",
    "priority": "critical",
    "title": "Опасная концентрация дебиторки",
    "description": "Долг контрагента ПАО «Монополия» достиг 38% от всей вашей дебиторской задолженности (4.5 млн руб.). Задержка их платежа парализует бизнес.",
    "ai_draft": "Alert: Предлагаю жесткий пуш. Сгенерирован оффер клиенту на скидку 1.5% за досрочное погашение части долга прямо сегодня. Альтернатива: передать этот долг в реестр на факторинг.",
    "status": "new",
    "date": "2023-10-23T11:05:00Z"
  },
  {
    "id": "5",
    "type": "Эрозия маржинальности",
    "priority": "high",
    "title": "Продажа в минус (Счет №899)",
    "description": "Менеджер выставил счет для ИП Смирнов на сумму 500 000 руб. с маржинальностью всего 1.2% (ниже допустимой нормы компании в 15%).",
    "ai_draft": "Alert: Рекомендуется срочно заблокировать отгрузку до выяснения обстоятельств. Нажмите кнопку, чтобы отправить уведомление руководителю отдела продаж.",
    "status": "in_progress",
    "date": "2023-10-22T16:45:00Z"
  },
  {
    "id": "6",
    "type": "Забытые авансы",
    "priority": "medium",
    "title": "Потерянный товар от ООО «СпецСнаб»",
    "description": "Выплачен аванс поставщику 35 дней назад на сумму 1 100 000 руб. Приходного ордера (поступления товаров) на эту сумму до сих пор нет.",
    "ai_draft": "Draft: Сгенерировано письмо менеджеру поставщика: «Коллеги, 15 числа мы оплатили счет №88. Товар не поступил на склад. Прошу срочно уточнить статус отгрузки».",
    "status": "stuck",
    "date": "2023-10-20T10:00:00Z"
  }
]
```

## 5. UI/UX Requirements
* **Mobile-First Approach**: The app layout must simulate a native mobile app (max-width container like `max-w-md mx-auto` for desktop views, large touch targets, seamless scrolling).
* **Bottom Navigation Bar**: Fixed at the bottom of the screen with two main tabs:
  * Tab 1: Входящие (Inbox / Diagnostics).
  * Tab 2: Мои задачи (My Tasks / Statuses).
* **Design Language**: Strict, modern, and corporate.
  * Background: Off-white or light gray.
  * Cards: White with soft shadows.
  * Accents: Deep Blue/Purple for AI features; Red/Yellow for alerts/warnings.

## 6. Deployment & CI/CD
* Ensure the project is Vercel-ready with no build-time errors.
* Fix all `console.log` warnings and ESLint errors.
* NextAuth secrets (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`) should be loaded from `.env.local`. 
* Provide a clear `README.md` explaining how to set up the `.env.local` file and deploy the app.

## 7. Execution Steps for the AI Developer
1. Initialize the project: `npx create-next-app@latest` (use TypeScript, Tailwind CSS, App Router).
2. Install dependencies: `next-auth`, `zustand`, `lucide-react` (for icons), and UI components from `shadcn/ui`.
3. Set up dummy env variables and configure NextAuth for Google Provider.
4. Implement the Zustand store to handle the Mock Data array and persist it to `localStorage`. Add actions to update task statuses.
5. Build the Login Screen.
6. Build the Onboarding flow with the fake 1C diagnostic skeleton loader.
7. Build the "Inbox" (Screen 3) and "Tasks Status" (Screen 4) views. Ensure card filtering works correctly based on their `status` property.
8. Set up `next-pwa` to make the application installable on mobile devices.
9. Deliver the final codebase structure, ensuring it is fully prepared for a git push and Vercel deployment.