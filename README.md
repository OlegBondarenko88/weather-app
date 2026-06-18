# Weather 98

A full-stack weather app built with Next.js. Search by city, view current conditions and a 3-day forecast, and get contextual planning tips — outfit suggestions, UV warnings, and sunrise/sunset times converted to your local timezone.

## Features

- **Home** — city search with recent history, current weather, 3-day forecast
- **Weather Details** — wind, humidity, UV index, sunrise/sunset, personalized recommendations
- **Favorites** — save cities manually and open them from a dedicated page
- **Search history** — recent city searches stored per browser (PostgreSQL)
- **Geolocation** — on first visit, the app requests browser location and loads weather for the detected city (falls back to a saved or manually selected city if denied)
- **Contextual insights** — advice based on temperature, rain, UV, wind, and humidity
- **Responsive UI** — Windows 98–inspired layout that works on mobile, tablet, and desktop
- **Loading & error states** — spinners, timeout handling, and retry actions

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| State | [Zustand](https://github.com/pmndrs/zustand) |
| Data fetching | Next.js API Routes + Open-Meteo API |
| Database | PostgreSQL + Prisma 7 |

External APIs (no API keys required):

- [Open-Meteo Forecast](https://open-meteo.com/) — current weather and daily forecast
- [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) — city search
- [Nominatim](https://nominatim.org/) — reverse geocoding for browser coordinates

## Getting Started

### Prerequisites

- Node.js 20+
- Yarn (or npm / pnpm)
- Docker Desktop (for local PostgreSQL)

### 1. Clone and install

```bash
git clone <repository-url>
cd weather-app
yarn install
```

### 2. Environment variables

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |

Default local value (matches `docker-compose.yml`):

```env
DATABASE_URL="postgresql://weather:weather@localhost:5432/weather_app"
```

Weather APIs (Open-Meteo, Nominatim) need no API keys.

### 3. Start PostgreSQL

```bash
yarn db:up
```

This starts PostgreSQL 16 in Docker on port `5432`.

### 4. Run migrations

```bash
yarn db:migrate
```

Applies Prisma migrations from `prisma/migrations/` and generates the client.

### 5. Start the dev server

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---|---|
| `yarn dev` | Start development server |
| `yarn build` | Production build |
| `yarn start` | Start production server |
| `yarn lint` | Run ESLint |
| `yarn db:up` | Start PostgreSQL in Docker |
| `yarn db:down` | Stop PostgreSQL container |
| `yarn db:migrate` | Apply Prisma migrations |
| `yarn db:studio` | Open Prisma Studio (DB GUI) |

### Troubleshooting

- **Database connection failed** — ensure Docker is running and `yarn db:up` completed successfully.
- **Prisma client out of date** — run `yarn db:migrate` or `npx prisma generate` after schema changes.
- **Weather request timed out** — external APIs can be slow; use the retry button on the error screen.

## State Management — Why Zustand?

The app shares a small amount of client-side state across multiple pages and hooks:

| Field | Purpose |
|---|---|
| `selectedCity` | Currently active city (search, geolocation, favorites) |
| `weather` | Mapped weather + 3-day forecast for `selectedCity` |
| `isLoading` | Whether a foreground weather fetch is in progress |
| `weatherError` | Last weather fetch error reason |

Store definition: [`store/useWeatherStore.ts`](store/useWeatherStore.ts)

**Zustand** was chosen over alternatives for this project:

| Criteria | Zustand | MobX / MST | React Context |
|---|---|---|---|
| Boilerplate | Minimal — one `create()` call, no providers | Higher — observables, actions, model definitions | Medium — context + provider + custom hooks |
| Bundle size | ~1 KB | Larger runtime | Built-in, but verbose patterns add code |
| Read outside React | `useWeatherStore.getState()` works in async helpers | Possible, but heavier setup | Awkward without extra utilities |
| Re-renders | Components subscribe to slices they need | Fine-grained, but overkill here | All consumers re-render on any change |
| Fit for this app | Shared weather UI state across 3 routes | Better for complex domain models with derived trees | Fine for 2–3 values, scales poorly |

**Why it fits this codebase:**

1. **Shared state across routes** — Home, Details, and Favorites all read the same `selectedCity` and `weather` without prop drilling or a global provider in `layout.tsx`.
2. **Async access outside React** — `fetchWeatherForCity`, `useCityLocationConfirm`, and background refresh call `useWeatherStore.getState()` from plain async functions instead of coupling fetch logic to component lifecycles.
3. **Right-sized complexity** — the state shape is flat (four fields, four setters). MobX-State-Tree would add model types, snapshots, and actions for little gain on this scope.
4. **Complements App Router** — Route Handlers proxy external weather APIs on the server; Zustand holds the client-side UI cache that multiple client components need at the same time.

**What is not in Zustand:**

- Favorites list — fetched in `useFavorites` (page-local state + API)
- Search form state — `useSearchForm` (input, dropdown, history)
- Persisted selected city — `localStorage` via `helpers/selectedCityStorage.ts`

## API Routes

The browser talks to internal Next.js Route Handlers; handlers call Open-Meteo / Nominatim on the server and Prisma for PostgreSQL data.

| Route | Method | Description |
|---|---|---|
| `/api/cities?name=` | GET | Search cities by name |
| `/api/cities?latitude=&longitude=` | GET | Resolve city from coordinates |
| `/api/weather?latitude=&longitude=&timezone=` | GET | Current weather + 3-day forecast |
| `/api/favorites` | GET | List favorite cities for guest user |
| `/api/favorites` | POST | Add favorite (`{ city_name }`) |
| `/api/favorites?id=` | DELETE | Remove favorite by id |
| `/api/search-history` | GET | List recent search terms for guest user |
| `/api/search-history` | POST | Save search term (`{ search_term }`) |
| `/api/search-history?id=` | DELETE | Remove history entry by id |

- Client helpers: [`app/api/client.ts`](app/api/client.ts)
- External fetch logic: [`app/api/api.ts`](app/api/api.ts)
- Axios wrapper + timeout handling: [`app/api/xhrService.ts`](app/api/xhrService.ts)

### Guest user (`user_id`)

There is no login yet. On the first favorites or search-history request the server creates a UUID and stores it in an `httpOnly` cookie (`weather_guest_user_id`). That value is saved as `user_id` in `favorite_cities` and `search_history`, so each browser keeps its own data.

Implementation: [`helpers/guestUser.ts`](helpers/guestUser.ts)

## Database

Prisma schema: [`prisma/schema.prisma`](prisma/schema.prisma)

**favorite_cities**

| Column | Type | Description |
|---|---|---|
| `id` | UUID | Primary key |
| `city_name` | string | Saved city name |
| `user_id` | string | Guest cookie UUID |
| `created_at` | timestamp | When the city was saved |

**search_history**

| Column | Type | Description |
|---|---|---|
| `id` | UUID | Primary key |
| `search_term` | string | City name from manual search |
| `user_id` | string | Guest cookie UUID |
| `timestamp` | timestamp | When the city was selected via search |

Data access:

- [`repositories/favoritesRepository.ts`](repositories/favoritesRepository.ts)
- [`repositories/searchHistoryRepository.ts`](repositories/searchHistoryRepository.ts)

Prisma client singleton: [`prisma/prisma.ts`](prisma/prisma.ts)

Migrations: [`prisma/migrations/`](prisma/migrations/)

## Caching

Weather data is cached at two levels to limit redundant API calls. Both use a **10-minute** window.

```
Browser                    Next.js server              Open-Meteo
   │                              │                        │
   │  GET /api/weather            │                        │
   │ ───────────────────────────► │                        │
   │                              │  unstable_cache hit?   │
   │                              │ ─── yes ──► return     │
   │                              │ ─── no ───────────────►│
   │ ◄─────────────────────────── │ ◄──────────────────────│
   │  Zustand store updated       │  cache stored 10 min   │
   │                              │                        │
   │  (after 10 min, tab open)   │                        │
   │  background refresh ────────►│  same cache layer      │
```

### 1. Server cache — `unstable_cache` (10 minutes)

[`getCachedCurrentWeatherByLocation`](app/api/api.ts) wraps the Open-Meteo forecast request:

| Setting | Value |
|---|---|
| TTL | `600` seconds (`CACHE_TTL_SECONDS` in `app/api/api.ts`) |
| Tag | `weather` (`CACHE_TAGS.WEATHER` in `config/constants.ts`) |
| Cache key | `latitude`, `longitude`, `timezone` |

Repeated `/api/weather` requests for the same city within 10 minutes are served from the Next.js data cache instead of calling Open-Meteo again.

City search (`/api/cities`) is **not** cached — results can change and queries are user-driven.

### 2. Client background refresh (10 minutes)

[`hooks/useBackgroundWeatherRefresh.ts`](hooks/useBackgroundWeatherRefresh.ts) silently re-fetches weather when:

- a 10-minute interval elapses while the tab stays open (`WEATHER_REFRESH_INTERVAL_MS`), or
- the user returns to a tab that has been inactive for 10+ minutes (`visibilitychange`)

Background fetches use `{ background: true }` in `fetchWeatherForCity`:

- do **not** show the loading spinner
- do **not** clear existing weather on failure (stale data stays visible)
- update the Zustand store on success

Foreground fetches (city change, retry) clear stale weather and show loading / error UI.

### 3. Network timeouts

[`app/api/xhrService.ts`](app/api/xhrService.ts) sets a 10-second axios timeout (`FETCH_TIMEOUT_MS`). Server-side external calls use `safeFetch`; browser calls use `getApiResponse`. Both map timeouts and network failures to `network_error`, shown in the UI with a retry button.

## Project Structure

```
app/
  api/                    # Route handlers + server/client API layer
    cities/route.ts
    weather/route.ts
    favorites/route.ts
    search-history/route.ts
    api.ts                # Open-Meteo / Nominatim fetch + server cache
    client.ts             # Browser API helpers
    xhrService.ts         # Axios client, timeouts, getApiResponse
    weatherMapper.ts
  page.tsx, details/, favorites/
components/               # UI grouped by feature (home, details, favorites, forecast)
hooks/                    # useSearchForm, useFetchWeather, useFavorites, …
store/                    # Zustand weather store
repositories/             # Prisma data access (favorites, search history)
helpers/                  # geolocation, recommendations, guest user, storage
prisma/                   # schema, migrations, Prisma client singleton
config/                   # routes, cache tags, timeouts
locale/                   # UI copy (en_US)
```

## Pages

| Route | Description |
|---|---|
| `/` | Search a city, view current weather and forecast |
| `/details` | Detailed stats, recommendations, extended forecast |
| `/favorites` | List of saved cities with quick navigation |

## AI / Agent Context

See [`AGENTS.md`](AGENTS.md) for architecture rules and feature goals used by coding agents.
