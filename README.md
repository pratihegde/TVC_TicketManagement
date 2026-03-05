# TVC Ticketing Tool

Internal ticketing/task management tool for The Vegan Community (TVC), built with React, Vite, React Router, Tailwind CSS, and localStorage persistence.

## Features

- Dashboard with stats cards, recent activity, my tickets, and priority heatmap
- Full ticket lifecycle: create, edit, update status, comment threads
- Kanban board with drag-and-drop columns (`Open -> In Progress -> Review -> Resolved`)
- List view with search, filters, and sortable columns
- Team selector (no auth) with editable role + fruit/vegetable avatar per member
- Dynamic user management (add/remove members), plus dark/light theme toggle
- Seeded with 10 realistic TVC operational and technical tickets
- SPA deploy-ready configuration for Vercel

## Tech Stack

- React 18 + Vite
- React Router
- Tailwind CSS
- Local state + `localStorage`

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Framework preset: `Vite`.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

`vercel.json` includes SPA rewrite rules so direct route access works for `/board`, `/list`, and `/tickets/:id`.

## Project Structure

```txt
src/
  components/
    Layout/Sidebar.jsx
    Layout/Header.jsx
    Dashboard/StatsCards.jsx
    Dashboard/ActivityFeed.jsx
    Tickets/TicketCard.jsx
    Tickets/TicketForm.jsx
    Tickets/TicketDetail.jsx
    Board/KanbanBoard.jsx
    Board/KanbanColumn.jsx
    ListView/TicketTable.jsx
    UI/Badge.jsx
    UI/Avatar.jsx
    UI/Modal.jsx
    UI/Button.jsx
    UI/Input.jsx
  pages/
    Dashboard.jsx
    Board.jsx
    ListView.jsx
    TicketDetail.jsx
  hooks/
    useTickets.js
    useLocalStorage.js
  context/
    TicketContext.jsx
    UserContext.jsx
  data/
    teamMembers.js
    mockTickets.js
  utils/
    ticketHelpers.js
  App.jsx
  main.jsx
```
