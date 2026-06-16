# Weather App – Project Context

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Goal

This is a Weather App where users can search weather data by city and get contextual insights to improve daily planning.

The app is not just about weather data — it focuses on helping users decide what to do and how to prepare for the day.

## Core Features

* Search weather by city
* Display current weather conditions
* Show forecast data (hourly / daily)
* Store search history in PostgreSQL

## Contextual Insights (important differentiator)

Based on weather data, the app provides:

* Outfit recommendations (e.g. jacket, umbrella, light clothing)
* Sunrise and sunset times
* "Feels like" temperature interpretation
* Simple human-readable advice (e.g. "Good day for walking", "Avoid outdoor activities in the evening")

## Location Behavior

* The application must detect the user's geolocation (browser-based permission)
* On first visit, the app should request location access
* If permission is granted:

  * The detected city becomes the default search location
  * Weather data is automatically loaded for that city
* If permission is denied:

  * The app falls back to a default city (e.g. "Kyiv")
* The user can always manually change the city

## Tech Stack

* Next.js (App Router)
* TypeScript
* Prisma ORM
* PostgreSQL
* Server Actions (preferred over API routes)

## Architecture Rules

* Keep logic on server side when possible
* Use Server Actions for database writes
* Prisma is the only database access layer
* Avoid unnecessary external libraries
* UI must be fully responsive and work correctly on mobile, tablet, and desktop screens

## Data Flow

1. User visits app
2. App requests geolocation (if not already granted)
3. Coordinates are converted to city name
4. Weather API fetches data for detected or default city
5. Server processes data and generates insights
6. Data is stored in PostgreSQL
7. UI displays weather and recommendations

## AI Guidance

When generating code:

* Prefer simple solutions over complex abstractions
* Do not over-engineer
* Always align with contextual insights feature
