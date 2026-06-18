# Campus Notification Platform

A React + TypeScript + Vite application for campus placement, result, and event notifications.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment example:
   ```bash
   cp .env.example .env
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Environment Variables

Set values in `.env`:

- `VITE_API_BASE_URL` - API endpoint base URL
- `VITE_ACCESS_CODE` - access code for auth requests
- `VITE_CLIENT_ID` - client id for auth
- `VITE_CLIENT_SECRET` - client secret for auth
- `VITE_ACCESS_TOKEN` - optional bearer token

## Architecture

- React + TypeScript + Vite frontend
- Material UI for component layout
- Axios client with bearer auth and retry middleware
- React Query for remote data fetching
- Custom logger middleware posting events to `/logs`
- Notifications page with filter, pagination, and card UI
- Priority inbox page with top N ranking logic

## Commands

- `npm run dev` - start local development
- `npm run build` - build production assets
- `npm run test` - run unit tests
- `npm run lint` - run ESLint

## Folder Structure

- `src/api` - Axios client and API integration
- `src/config` - environment configuration
- `src/components` - reusable UI components
- `src/hooks` - React Query hooks
- `src/pages` - application pages and routes
- `src/shared/logger` - logging middleware
- `src/utils` - heap and priority inbox utilities

## Assumptions

- Users are already authenticated when they access the app
- API returns notifications with `id`, `title`, `body`, `notification_type`, `read`, and `created_at`
- Logging API is available at `${VITE_API_BASE_URL}/logs`
- Priority ranking should prioritize unread placement notifications first, then results, then events
