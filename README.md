# Campaign Analytics Dashboard

A high-performance dashboard for monitoring advertising campaign data built with Next.js 14, TypeScript, and TailwindCSS.

## Features

- Display 5,000+ campaign rows with smooth scrolling
- Sort by clicking column headers
- Search across campaign data
- Filter by category
- Resizable columns
- Show/hide columns
- Responsive design for desktop and tablet

## Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: TailwindCSS
- **Data Source**: DummyJSON Products API

## Design Decisions

### Virtual Scrolling
I implemented custom virtual scrolling to handle 5000+ rows efficiently. Only visible rows (about 30) are rendered at any time, which keeps the DOM small and maintains 60fps scrolling performance.

### Data Strategy
The app fetches 100 real products from DummyJSON API, then generates synthetic variants to reach 5000 rows. Each product gets campaign metrics (impressions, clicks, conversions, etc.) added to simulate real analytics data.

### State Management
Used React hooks (useState, useMemo) without external libraries. useMemo prevents unnecessary recalculations when filtering and sorting large datasets.

### TypeScript
Enabled strict mode with no `any` types. All components and functions are fully typed for better development experience and error catching.

## Architecture

```
app/
├── layout.tsx          # Root layout
├── page.tsx            # Main page
└── globals.css         # Global styles

components/
├── Dashboard.tsx       # Main container
├── DataTable.tsx       # Virtual scrolling table
├── TableHeader.tsx     # Sortable headers
├── TableRow.tsx        # Row rendering
├── FilterControls.tsx  # Search and filters
└── ColumnManager.tsx   # Column visibility

hooks/
└── useVirtualScroll.ts # Virtual scroll logic

lib/
├── dataService.ts      # API and data generation
└── dataUtils.ts        # Sorting and filtering

types/
└── index.ts            # TypeScript types
```

## Performance

- **Initial Load**: < 2 seconds (including API fetch and data generation)
- **Scrolling**: Smooth 60fps with 5000+ rows
- **Sorting/Filtering**: No UI freezing

### Optimizations
- Virtual scrolling (only render visible rows)
- useMemo for expensive calculations
- Passive scroll listeners
- CSS transforms for positioning

## Tradeoffs

### What I Chose
1. **Custom Virtual Scrolling** - More work upfront but lighter bundle size and full control over rendering
2. **Client-side Data Generation** - Simpler architecture, meets API requirement while reaching 5000 rows
3. **Fixed Row Height** - Simplifies virtual scroll calculations significantly
4. **No URL Persistence** - Faster to build, acceptable for MVP

### Limitations
- Fixed row height means long text gets truncated
- State resets on page refresh
- No backend pagination (all data client-side)

## Future Improvements

With more time, I would add:

1. **URL State** - Store filters/sort in URL params for sharing
2. **Keyboard Navigation** - Arrow keys and keyboard shortcuts
3. **Better Accessibility** - ARIA labels and screen reader support
4. **Tests** - Unit tests for utils, integration tests for components
5. **Pagination** - Server-side pagination for truly large datasets
6. **Advanced Filters** - Range filters for numeric columns
7. **Dark Mode** - Theme toggle

## Data Schema

Each row includes:
- Product info (id, title, category, brand)
- Campaign metrics (impressions, clicks, conversions, spend)
- Calculated KPIs (CTR, conversion rate, ROI)

## Testing

To verify performance:
1. Open Chrome DevTools → Performance
2. Start recording while scrolling
3. Check FPS stays at 60

To test features:
- Click column headers to sort
- Type in search box to filter
- Select category from dropdown
- Drag column borders to resize
- Use Column Manager to show/hide columns

## Time Spent

Approximately 2.5 hours total:
- Setup and configuration: 15min
- Data fetching/generation: 20min
- Virtual scrolling table: 45min
- Sorting and filtering: 25min
- Column management: 30min
- Documentation: 15min

---

Built for the Campaign Analytics Dashboard assignment.
