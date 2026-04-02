fintrack — Finance Dashboard
A clean, dark-themed personal finance dashboard built with vanilla HTML, CSS, and JavaScript. No frameworks, no build step — just open the file and go.
---
Overview
fintrack lets users track income and expenses, visualise spending patterns, and understand their financial health at a glance. It simulates role-based access (Viewer vs Admin) entirely on the frontend, persists data in `localStorage`, and supports CSV export.
---
Getting Started
Download `finance-dashboard.html`
Open it in any modern browser (Chrome, Firefox, Safari, Edge)
That's it — no install, no server, no dependencies to manage
> Chart.js is loaded from a CDN (`cdn.jsdelivr.net`), so an internet connection is required on first load. After that, the app works fully offline.
---
Features
Dashboard Overview
Summary cards — Net Balance, Total Income, Total Expenses with transaction counts
Balance Trend chart — line chart showing running balance over time (Chart.js)
Spending Breakdown chart — doughnut chart of expenses by category
Transactions
Full transaction table with date, category, description, type, and amount
Search across category, description, and date
Filter by type (income / expense) and by category
Sort by date or amount, ascending or descending
CSV export of the currently filtered view
Add, edit, and delete (Admin role only)
Role-Based UI
Switch roles using the toggle in the sidebar:
Role	Capabilities
Viewer	Read-only — browse, search, filter, export
Admin	Everything above + add, edit, and delete transactions
No backend or authentication is involved — this is a frontend simulation for demonstration purposes.
Insights
Highest spending category
Savings rate (income − expenses ÷ income), with a health indicator
Category spending bars ranked by amount
Month-by-month income vs expense comparison table
Summary stats: total transactions, average expense, number of categories
Data Persistence
All transactions are saved to `localStorage` automatically. Data survives page refreshes and browser restarts. To reset to the default dataset, clear `localStorage` for the page (DevTools → Application → Local Storage → Clear).
---
Project Structure
The entire project is a single self-contained HTML file:
```
finance-dashboard.html
├── <style>          CSS with custom properties (dark theme, typography)
├── <body>           Sidebar navigation + three page panels
└── <script>         State management, rendering, event handling
```
State Object
All application state lives in one place:
```js
const state = {
  transactions: [...],   // Array of transaction objects
  role: 'viewer',        // 'viewer' | 'admin'
  search: '',            // Search query string
  typeFilter: '',        // 'income' | 'expense' | ''
  catFilter: '',         // Category string | ''
  sort: 'date-desc',     // 'date-desc' | 'date-asc' | 'amount-desc' | 'amount-asc'
  editingId: null,       // ID of transaction being edited, or null
};
```
Transaction Schema
```js
{
  id:       number,   // Unique ID (Date.now() for new entries)
  date:     string,   // ISO date: "YYYY-MM-DD"
  amount:   number,   // Positive number
  category: string,   // e.g. "Groceries"
  type:     string,   // "income" | "expense"
  desc:     string,   // Optional description
}
```
---
Design Decisions
Dark-first — dark backgrounds reduce eye strain for data-heavy UIs
DM Mono for data and UI chrome — monospaced digits align cleanly in tables and cards
Fraunces for headings — a high-contrast serif that brings editorial character
Accent green (`#c8f060`) for positive/primary actions; red for expenses; blue for balance — clear semantic colour coding
Single-file architecture — zero tooling overhead; easy to share, review, and submit
---
Technologies
Tool	Purpose
HTML / CSS / JS	Core structure, styling, interactivity
Chart.js 4	Line and doughnut charts
Google Fonts	DM Mono + Fraunces typefaces
localStorage	Client-side data persistence
---
Assignment Requirements Checklist
Requirement	Status
Summary cards (Balance, Income, Expenses)	✅
Time-based visualisation (balance trend)	✅

Categorical visualisation (spending breakdown)	✅
Transaction list with date, amount, category, type	✅
Filtering and search	✅
Sorting	✅
Role-based UI (Viewer / Admin)	✅
Add / edit / delete (Admin)	✅
Insights — highest spending category	✅
Insights — monthly comparison	✅
Insights — savings rate & stats	✅
State management (search, filters, role, data)	✅
Responsive design	✅
Empty / no-data state handling	✅
Dark mode	✅
Data persistence (localStorage)	✅
Export (CSV)	✅
---
Screenshots
> Open `finance-dashboard.html` in your browser to see the live interface across the Overview, Transactions, and Insights pages.
---
License
This project was created as a frontend assignment submission. Feel free to use or adapt it.
