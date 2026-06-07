# Jamstack Test: GitHub Repository Listing

React + Vite implementation of the Catch Design Jamstack challenge.

## Features

- Fetches GitHub organization repositories from the required GitHub API endpoint.
- Displays 10 repositories per page and supports previous/next pagination.
- Loads at least the first 30 repositories across the first three pages.
- GitHub-inspired repository cards with language, stars, forks, visibility, and updated date.
- Loading, empty, and error states.
- Semantic list markup, keyboard-accessible controls, ARIA live regions, and responsive styles.
- Component tests for loading, pagination, and API error handling.

## Requirements

- Node.js 20+
- npm 10+

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Scripts

```bash
npm run dev
npm run build
npm test
```

## Notes

The app calls GitHub's public API directly:

```text
https://api.github.com/orgs/github/repos?sort=name&per_page=10&page=1
```

Unauthenticated GitHub requests are rate limited. If the rate limit is reached, the UI shows a clear error and keeps the pagination controls stable.
