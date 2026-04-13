# FOSSEE Workshop Booking — UI Redesign

This is my redesign of the FOSSEE Workshop Booking website as part of the Python screening task. The original site works fine but looks outdated and is hard to use on mobile. I rebuilt the frontend using React to make it cleaner, faster and more usable on phones.

---

## How to run it

You need Node.js installed. Then:

```bash
cd fossee-react
npm install
npm run dev
```

Go to `http://localhost:5173` in your browser.

To also run the original Django backend:

```bash
cd workshop_booking
venv\Scripts\activate
python manage.py runserver
```

Go to `http://127.0.0.1:8000`.

---

## What I built

I redesigned four main pages:

- **Home** — hero section explaining what FOSSEE is, with feature cards
- **Workshop Statistics** — summary cards, search bar, and a clean data table
- **Workshop Stats** — bar chart for monthly data, type breakdown, upcoming workshops
- **Profile Statistics** — instructor and coordinator tables with activity bars

---

## What guided my design decisions

The main thing I kept in mind was that students at colleges across India are the primary users, and most of them will be on their phones. The original site was built desktop-first and the tables were basically unusable on small screens.

So I started every component at 375px width and worked upward. On mobile, tables turn into card stacks where each row shows its own label — no horizontal scrolling needed. The navbar collapses into a hamburger menu.

I also wanted the data to be readable at a glance. The original statistics page had no summary — you had to scroll through an entire table to understand anything. I added stat cards at the top of each page so the key numbers are immediately visible.

For the visual style I kept things simple — dark navy header, a red accent color, clean white cards. Nothing too flashy because the content is what matters here.

---

## Responsiveness

I used CSS Grid with `auto-fit` and `minmax` for card layouts so they reflow naturally on any screen size. Tables use a CSS trick with `data-label` attributes and `::before` pseudo-elements to become stacked card lists on mobile. The navbar has a hamburger toggle for small screens.

---

## Trade-offs I made

**No charting library** — I built the bar chart myself with HTML divs and CSS instead of using Chart.js. It saves about 60KB of JavaScript which matters on slow mobile connections. The chart is simpler but loads instantly.

**Simple routing** — I used `window.location.pathname` instead of React Router. It means the page reloads when you click a nav link, which isn't ideal, but it kept the setup simple and easy to understand.

**Mock data** — The React app uses hardcoded sample data right now. Connecting it to the Django backend would need API endpoints to be added to the Django views, which I kept out of scope for this task to focus on the UI.

---

## The hardest part

Getting the tables to work properly on mobile was the trickiest part. The approach I used — hiding the `<thead>` and using CSS `::before` content from `data-label` attributes to show labels inline — looks simple but took a few iterations to get right. Making sure every `<td>` had the right `data-label` prop in JSX and matched the CSS selector was easy to get out of sync.

---

## Screenshots

*(Add before and after screenshots here)*

---

## Commits

I tried to keep commits small and logical:

- initial commit — saved the original Django project first
- setup: initialise react app with vite
- feat: add responsive navbar component
- feat: add home page with hero section and feature cards
- feat: add workshop statistics page with summary cards and search
- feat: add profile statistics page with instructor and coordinator tabs
- feat: add workshop stats page with bar chart and upcoming table
- docs: add readme with setup and design reasoning