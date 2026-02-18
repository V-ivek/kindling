# Kindling

A privacy-preserving, location-aware content network built on Kusama.

## Overview

Kindling is a decentralized content distribution platform that combines location-aware publishing with privacy-preserving cryptographic protocols. Users can publish location-tagged content, generate zero-knowledge location proofs, and contribute node resources to earn KNDL tokens.

## Features

- **Location-Aware Content Publishing** - Drop encrypted content at your current coordinates with configurable precision masking
- **Server-Enforced Coordinate Obfuscation** - Coordinates are quantized by selected precision (`exact`, `precise`, `local`, `regional`) before storage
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
| GET    | `/api/content`      | Fetch published content (supports `?precision=<exact\|precise\|local\|regional>&limit=1..200&minLat=&maxLat=&minLon=&maxLon=` for map-bounded queries) |
| GET    | `/api/content/:id`  | Fetch a single content item  |
| POST   | `/api/content`      | Publish new content (coordinates are masked according to `precision` before persistence) |
| GET    | `/api/node/metrics` | Get node performance metrics |
| POST   | `/api/node/metrics` | Update node metrics (partial payload, at least one field required) |

## License

MIT
