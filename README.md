# Kindling

A privacy-preserving, location-aware content network built on Kusama.

## Overview

Kindling is a decentralized content distribution platform that combines location-aware publishing with privacy-preserving cryptographic protocols. Users can publish location-tagged content, generate zero-knowledge location proofs, and contribute node resources to earn KNDL tokens.

## Features

- **Location-Aware Content Publishing** - Drop encrypted content at your current coordinates with configurable precision masking
- **Zero-Knowledge Location Proofs** - Prove your zone without revealing exact coordinates using simulated ZK-SNARK circuits
- **Interactive Map Dashboard** - Real-time visualization of nearby content signals and network nodes
- **Node Performance Metrics** - Track storage, compute, bandwidth, uptime, reputation, and quality scores via radar charts
- **Kindle Score System** - Proof-of-resource scoring mechanism that determines user influence and reward share

## Tech Stack

- **Frontend**: React, TypeScript, Vite, TailwindCSS, Framer Motion
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Mapping**: React-Leaflet with CARTO dark tiles
- **Charts**: Recharts
- **Routing**: Wouter

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database

### Installation

```bash
npm install
```

### Database Setup

```bash
npm run db:push
```

### Development

```bash
npm run dev
```

The app runs at `http://localhost:5000`.

## Project Structure

```
├── client/               # React frontend
│   └── src/
│       ├── components/   # Reusable UI components
│       ├── pages/        # Route pages (Home, Dashboard, Publish, Whitepaper)
│       └── lib/          # Utilities and query client
├── server/               # Express backend
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Database storage interface
│   └── db.ts             # PostgreSQL connection
└── shared/
    └── schema.ts         # Drizzle schema & Zod validators
```

## API Endpoints

| Method | Endpoint            | Description                  |
|--------|---------------------|------------------------------|
| GET    | `/api/content`      | Fetch all published content  |
| GET    | `/api/content/:id`  | Fetch a single content item  |
| POST   | `/api/content`      | Publish new content          |
| GET    | `/api/node/metrics` | Get node performance metrics |
| POST   | `/api/node/metrics` | Update node metrics          |

## Validation Rules

- `POST /api/content`
  - `title`: 2-120 chars
  - `body`: 10-5000 chars
  - `latitude`: `-90` to `90`
  - `longitude`: `-180` to `180`
  - `precision`: `exact | precise | local | regional`
- `POST /api/node/metrics`
  - At least one field required
  - `storage`, `compute`, `bandwidth`, `uptime`, `reputation`, `quality`: `0-150`
  - `kindleScore`: `0-100000`

## License

MIT
