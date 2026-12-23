# Health Tracker

A React app for logging daily health metrics and seeing how they change over time. Record weight, steps, sleep, water, resting heart rate, blood pressure, mood and notes, then follow your progress on a dashboard of goal cards, period averages and charts. It runs entirely in the browser with no backend.

## Features

- **Daily log**: one entry per date. Saving a date that already has an entry updates it. Every field is validated against a sensible range with inline errors, the date defaults to today, and future dates are rejected.
- **Dashboard**: a greeting, today's progress towards step, water and sleep goals, latest weight against your target, BMI with its category, latest vitals and your logging streak. A 7/30/90-day selector drives the period averages (compared with the previous period) and the charts for weight (with a target line), steps and sleep and water (with goal lines), resting heart rate and blood pressure.
- **History**: a sortable table of entries with a date-range filter, edit and delete (with confirmation) and CSV export of the rows on screen.
- **Profile and goals**: name, age, height, optional gender, daily goals and a target weight. Sample data can be loaded and all data reset from the same page, with a confirmation before anything is replaced or deleted.
- **Interface**: light and dark themes (following the system setting until you pick one), a sidebar on larger screens and a bottom tab bar on phones, labelled form fields and charts, and toast notifications.

New here? Load the sample data from the empty dashboard to see the app filled with three months of entries.

## Tech stack

- React 19 and Vite 8
- React Router 7
- Recharts 3 for charts, React Icons for icons
- Plain CSS with custom properties for theming
- Vitest, React Testing Library and jsdom for tests
- ESLint 10 with a flat config and the React Hooks and React Refresh plugins

State lives in a React context backed by `useReducer`. Business logic such as BMI, statistics, streaks, CSV export, sample data and validation is written as pure functions in `src/utils`, which keeps components small and the logic easy to test.

## Project structure

```
health-tracker-app/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── charts/        Chart card, line and bar chart wrappers, tooltip
│   │   ├── dashboard/     Goal, weight, BMI, vitals and streak cards, period summary
│   │   ├── history/       Date filters and the sortable entries table
│   │   ├── layout/        App shell, sidebar navigation, page header, theme toggle
│   │   ├── log/           Daily log form and mood picker
│   │   ├── profile/       Profile, goals and data settings
│   │   └── ui/            Form fields, confirm dialog, toasts, progress bar, empty state
│   ├── constants/         Metric, goal and profile field definitions
│   ├── context/           Health data reducer, actions and providers
│   ├── hooks/             useHealth, useToast, useTheme, useForm
│   ├── pages/             Route components
│   ├── styles/            Design tokens and stylesheets
│   ├── test/              Test setup and render helper
│   ├── utils/             Pure helpers and their tests
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting started

Requirements: Node.js 22.22+, 24.15+ or 26+ (the minimum versions supported by the test tooling) and npm.

```bash
npm install
npm run dev
```

Open the local URL that Vite prints, usually http://localhost:5173.

To create and preview a production build:

```bash
npm run build
npm run preview
```

The app uses client-side routing, so a static host needs to serve `index.html` for unknown paths.

## Scripts

| Command              | Description                              |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the development server             |
| `npm run build`      | Build for production into `dist/`        |
| `npm run preview`    | Serve the production build locally       |
| `npm run lint`       | Lint the project with ESLint             |
| `npm test`           | Run the test suite once                  |
| `npm run test:watch` | Run the tests in watch mode              |

## Tests

Tests sit next to the code they cover and run in jsdom with Vitest.

- Unit tests for the pure utilities: dates and range filtering, BMI and categories, period averages and comparisons, streaks, CSV export, the sample data generator, validation and form conversion.
- Unit tests for the reducer, including restoring saved state from storage.
- Component tests with React Testing Library for the log form's validation and the dashboard's empty state.

```bash
npm test
```

## Data and privacy

All data stays in your browser's `localStorage` under the keys `health-tracker:data` (entries, profile and goals) and `health-tracker:theme`. Nothing is sent to a server. Use **Reset all data** on the Profile page, or clear the site's data in your browser, to remove it.

BMI categories follow the WHO ranges for adults. The app is a personal tracker and not a substitute for medical advice.
