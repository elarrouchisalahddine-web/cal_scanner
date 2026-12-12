# Budget AI

An AI-powered budget tracker built with **Expo (SDK 58) + React Native + TypeScript**.
It mirrors the Cal AI Flutter app in this repo — same flow, same design, same architecture —
but for money instead of calories.

| Cal AI (Flutter)                         | Budget AI (Expo)                                    |
| ---------------------------------------- | --------------------------------------------------- |
| Splash → 6-step onboarding               | Splash → 6-step onboarding                          |
| Gender, age, height, activity, goal      | Currency, income, fixed bills, spending style, goal |
| Estimated daily calories + macro goals   | Daily budget + Needs / Wants split + savings        |
| Ring: kcal eaten of daily goal           | Ring: money spent of daily budget (red when over)   |
| Protein / Fats / Carbs rings             | Needs / Wants / This month rings                    |
| Scrollable date strip                    | Scrollable date strip (log to any past day)         |
| Snap a meal → Groq vision model → macros | Snap a receipt → Groq vision model → total + category |
| Meal list + detail (edit / delete)       | Expense list + detail (edit / delete)               |
| Cubit + SharedPreferences + get_it       | Zustand stores + AsyncStorage + repositories        |

## How the budget is calculated

`src/features/onboarding/domain/calculateBudget.ts`

1. Fixed bills come out of income first.
2. Savings are set aside by goal: **Save more 30%**, **Pay off debt 25%**, **Stay balanced 20%** of income
   (never more than what's left after bills).
3. The rest is your monthly spendable money, divided by 30.4 for a **daily budget**.
4. The daily budget is split into wants by lifestyle — **Frugal 30%**, **Balanced 40%**, **Comfortable 50%** — and needs get the rest.

Each expense category counts toward Needs (groceries, housing, bills, transport, health) or Wants (dining, shopping, fun, other).

## Getting started

```bash
cd budget_tracker
npm install
cp .env.example .env.local   # then put your Groq key in it
npx expo start               # scan the QR code with Expo Go, or press w for web
```

Get a key at https://console.groq.com/keys. Without one, the app still works: scans show an error and you fill the details in by hand.

> `EXPO_PUBLIC_` variables are bundled into the app, just like the Flutter app ships its key in `.env`.
> For a public release, call Groq from your own server instead.

## Scripts

```bash
npm test            # unit tests (budget math, receipt parsing)
npm run typecheck   # tsc --noEmit
npx expo lint
```

## Project structure

```
src/
├── app/                      # Expo Router screens
│   ├── index.tsx             # splash → onboarding or home
│   ├── onboarding.tsx
│   ├── home.tsx              # dashboard
│   ├── scan.tsx              # AI receipt result (review + save)
│   ├── add.tsx               # manual expense
│   └── expense/[id].tsx      # edit / delete
├── core/                     # Result/Failure type, HTTP, date + currency utils
├── components/               # AppButton, BackButton, OptionCard, ProgressRing…
├── theme/                    # colors + Poppins typography (same as Cal AI)
└── features/
    ├── onboarding/{domain,data,presentation}
    └── expenses/{domain,data,presentation}
```
