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

---

# Addendum A — Daily Data Pipeline & Dashboard Summary

This addendum extends the original spec with a production-oriented data flow, a top-of-screen financial summary, recommendation impact indicators, and quick-copy controls.

## A1. Daily Data Sync Pipeline

### Schedule & Trigger
* Every day at **03:30 AM** (server time), a scheduled service inside the 1C backend collects the actual operational data for the **previous calendar day**.
* Data includes: updated receivables/payables balances, payment schedule, transaction journals, and any status changes relevant to previously issued recommendations.

### Push Protocol (1C → AI-Agent)
* 1C pushes a JSON payload to the AI-Agent service via a **POST /api/sync** endpoint.
* The payload contains:
  * `sync_date` — the business date the data covers (yesterday).
  * `accounts_receivable` — total дебиторская задолженность (RUB).
  * `accounts_payable` — total кредиторская задолженность (RUB).
  * `upcoming_payments` — array of the nearest payments with dates and amounts.
  * `recommendation_updates` — array of objects `{ recommendation_id, new_status, resolved_at? }` reflecting actions taken inside 1C (e.g., invoice paid, shipment received).

### AI-Agent Processing (on receive)
Upon receiving the sync payload the AI-Agent performs the following:

1. **Close resolved recommendations** — any recommendation whose `recommendation_id` appears in `recommendation_updates` with status `"resolved"` is automatically moved to **Решены**.
2. **Highlight ignored recommendations** — any recommendation that was issued ≥ 2 syncs ago, is still in status `"new"`, and has **no** corresponding update in `recommendation_updates`, is flagged with a visual badge **"Без реакции"** (No action taken) and promoted to the top of the feed.
3. **Generate new recommendations** — based on the fresh data, the AI-Agent may produce new recommendation cards following the existing card structure (Section 4 of the original spec).
4. **Compute the Health Index** (see A3 below).

### Mock Implementation (MVP)
For the prototype, the sync is simulated:
* On every app launch (or pull-to-refresh) a `simulateSync()` function runs that:
  * Picks a random subset of existing `"new"` recommendations and closes 1–2 of them (moved to `"resolved"`).
  * Flags remaining long-standing `"new"` items with the **"Без реакции"** badge.
  * Generates fresh `accounts_receivable`, `accounts_payable`, and `upcoming_payments` values from a mock range and stores them in the Zustand store (persisted to `localStorage`).

---

## A2. Financial Summary Panel ("Daily Snapshot")

A compact, always-visible panel displayed at the **top of Screen 3 (Inbox)** and also shown **immediately after Onboarding (Screen 2)** before the full feed loads.

### Content
The panel shows **up to 3 key financial numbers** pulled from the latest sync:

| # | Metric | Label (Russian) | Format |
|---|--------|-----------------|--------|
| 1 | Accounts Receivable | Дебиторская задолженность | `₽ X.X млн` |
| 2 | Accounts Payable | Кредиторская задолженность | `₽ X.X млн` |
| 3 | Nearest Payment | Ближайший платёж | `₽ X.X млн · через N дн.` |

### Health Index Badge
Below the three numbers, display a single **Health Index** indicator representing the overall state of operational cash flow:

| State | Label | Color | Condition (simplified) |
|-------|-------|-------|------------------------|
| Fine | В норме | 🟢 Green | AR/AP ratio > 1.2 and no payments overdue |
| Issues | Есть вопросы | 🟡 Yellow | AR/AP ratio between 0.8–1.2 or 1+ payment within 3 days |
| Risky | Риск | 🔴 Red | AR/AP ratio < 0.8 or overdue payments exist |

### Visual Design
* Full-width card with a subtle gradient or tinted background that matches the Health Index color (very light tint, not overwhelming).
* Numbers displayed in a **3-column grid** with the label above and the value below, using bold monospaced figures.
* **Responsive breakpoint:** On screens narrower than 380px the grid **collapses to a single vertical stack** (one metric per row, full width) to prevent text truncation and maintain readability on small devices.
* Health badge is a rounded pill below the grid, centered.
* The panel should feel like the "hero" section — the first thing the CEO sees.
* All tap targets within the panel must be at least **44×44px** per Apple HIG / Material guidelines.

### Update Indicator
* Show a subtle timestamp: "Данные за [date]" (Data for [date]) aligned to the bottom-right of the panel, so the CEO always knows how fresh the numbers are.

---

## A3. Recommendation Impact Indicator

Each recommendation card (as defined in Section 3, Screen 3 of the original spec) is extended with an **impact tag** showing how executing the recommendation would affect the two key aggregates.

### Tag Format
A small inline badge placed directly below the card title:

* **↓ Дебиторская задолженность** — the action decreases AR (e.g., collecting a debt).
* **↑ Дебиторская задолженность** — the action increases AR (rare, informational).
* **↓ Кредиторская задолженность** — the action decreases AP (e.g., paying a supplier, settling an advance).
* **↑ Кредиторская задолженность** — the action increases AP (e.g., requesting a payment deferral from a supplier adds to outstanding payables).

A single recommendation may carry **one or two** impact tags (e.g., "collect debt from client" decreases AR **and** may also decrease AP if the funds are used to pay a supplier — though typically one tag suffices).

### Visual Style
* Arrow icon (↓ green for decrease / ↑ amber for increase) + metric name in a compact pill.
* **Mobile interaction (primary):** Tapping the pill expands an inline detail row directly below the tag showing the estimated monetary impact (e.g., "−1 250 000 ₽ к дебиторской задолженности"). A second tap collapses it. This replaces hover tooltips, which do not exist on touch devices.
* **Desktop fallback:** On pointer devices a CSS hover tooltip may be shown in addition to the tap behavior.

### Mock Data Extension
Add two new fields to every item in the mock data array:

```json
{
  "impact_metric": "accounts_receivable" | "accounts_payable",
  "impact_direction": "decrease" | "increase",
  "impact_amount": 1250000
}
```

Updated mock examples:

| id | impact_metric | impact_direction | impact_amount |
|----|---------------|------------------|---------------|
| 1 | accounts_receivable | decrease | 1250000 |
| 2 | accounts_payable | decrease | 900000 |
| 3 | accounts_receivable | decrease | 840000 |
| 4 | accounts_receivable | decrease | 4500000 |
| 5 | accounts_receivable | decrease | 500000 |
| 6 | accounts_payable | decrease | 1100000 |

---

## A4. Copy Recommended Action Text

Each recommendation card that contains an `ai_draft` field gains a **copy button** allowing the CEO to instantly copy the draft text to the clipboard for forwarding via messenger, email, or any communication channel.

### Behavior
* **Button placement:** The copy icon button is placed on its **own row** below the primary action buttons ("Взять в работу" / "Отклонить"), spanning full card width with a left-aligned icon + label layout. This prevents the action row from becoming too cramped on narrow screens and keeps every touch target at least **44×44px**.
* **Label:** Visible inline text — "Скопировать текст" (Copy text) — next to the icon. On mobile, visible labels are preferred over hover-only tooltips.
* **On tap:**
  1. Copy the `ai_draft` text to the system clipboard using the `navigator.clipboard.writeText()` API.
  2. Show a brief toast notification: "Текст скопирован" (Text copied).
  3. The button icon temporarily changes to a checkmark (✓) for 2 seconds to confirm the action.
* **Fallback:** If the Clipboard API is unavailable (older browsers), fall back to a `document.execCommand('copy')` approach with a hidden textarea.

### UX Rationale
The CEO's primary workflow after reviewing a recommendation is to forward the suggested action to the responsible person (accountant, sales manager, lawyer) via WhatsApp, Telegram, or email. A one-tap copy eliminates friction and makes the AI draft immediately actionable.

---

## A5. Updated Screen Flow Summary

```
Login → Onboarding (first visit only)
                ↓
        [Simulated 1C sync / loading]
                ↓
   ┌── Financial Summary Panel ──┐
   │  ДЗ   │   КЗ   │ Ближ. платёж │
   │ Health Index: Fine/Issues/Risky │
   └─────────────────────────────────┘
                ↓
        Inbox Feed (Screen 3)
   ┌─────────────────────────────┐
   │ [Без реакции badge if ignored] │
   │ Card title                     │
   │ ↓ Дебиторская задолженность    │  ← impact tag
   │ Description + AI draft         │
   │ [Взять в работу] [Отклонить]    │
   │ [📋 Скопировать текст]          │  ← copy row (own line)
   └─────────────────────────────┘
                ↓
        Task Management (Screen 4)
        (unchanged from original spec)
```

## A6. Updated Mock Data Payload (for Sync Simulation)

```json
{
  "sync_date": "2023-10-24",
  "accounts_receivable": 12450000,
  "accounts_payable": 8730000,
  "upcoming_payments": [
    { "counterparty": "ООО «Альфа Трейд»", "amount": 1500000, "due_date": "2023-10-27" },
    { "counterparty": "ИП Козлов", "amount": 620000, "due_date": "2023-10-29" },
    { "counterparty": "ПАО «Монополия»", "amount": 3200000, "due_date": "2023-11-01" }
  ],
  "recommendation_updates": [
    { "recommendation_id": "5", "new_status": "resolved", "resolved_at": "2023-10-24T02:00:00Z" }
  ],
  "health_index": "issues"
}
```

## A7. Implementation Notes for AI Developer

10. Extend the Zustand store with a `dailySnapshot` slice containing `accounts_receivable`, `accounts_payable`, `upcoming_payments[]`, and `health_index`. Persist to `localStorage`.
11. Create a `simulateSync()` utility that generates realistic mock snapshot data and processes recommendation status updates. Call it on app mount and on pull-to-refresh.
12. Build the `<FinancialSummaryPanel />` component. Place it at the top of the Inbox screen and render it immediately after the onboarding loading animation completes.
13. Extend each recommendation card component with the `<ImpactTag />` sub-component reading `impact_metric` and `impact_direction` from card data.
14. Add the `<CopyDraftButton />` component to each card. Use the Clipboard API with a toast notification (can reuse shadcn/ui `Toast` or `Sonner`).
15. Add the `"Без реакции"` visual badge to the card component, shown conditionally when the card has been in `"new"` status for ≥ 2 sync cycles.