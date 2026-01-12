# Sands Catering Demo

A real-time kitchen status board and customer delivery tracking demo application built for [Sands Catering](https://www.sandscatering.co.uk/) - London's trusted office and business event caterer since 1972.

## Overview

This application demonstrates a modern Kitchen Display System (KDS) with three integrated modules:

1. **Kitchen Status Board** - iPad-mounted displays showing real-time order status by department (Salads, Platters, Hot Food, Desserts, Beverages). Features a dark mode UI optimised for kitchen environments.

2. **Operations Dashboard** - Consolidated view with draggable Kanban board for managing all orders. Filter by VIP orders, late deliveries, and substitutions.

3. **Customer Tracking** - Live order tracking page with progress timeline, ETA display, substitution alerts, and simulated driver map.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI + shadcn/ui
- **State Management**: Zustand
- **Drag & Drop**: dnd-kit

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Project Structure

```
app/
├── page.tsx                    # Landing page
├── demo/page.tsx               # Demo control panel
├── ops/page.tsx                # Operations dashboard
├── kitchen/[department]/       # Department-specific KDS views
└── track/[orderId]/            # Customer order tracking

components/
├── kitchen/                    # Kitchen display components
├── ops/                        # Operations dashboard components
├── tracking/                   # Customer tracking components
└── ui/                         # Shared UI components (shadcn/ui)

lib/
├── store.ts                    # Zustand state management
├── types.ts                    # TypeScript interfaces
├── mock-data.ts                # Demo data
└── utils.ts                    # Utility functions
```

## Demo Features

The demo control panel (`/demo`) allows you to:

- Reset data to initial mock values
- Fast-forward all orders to the next state
- Trigger delivery delays with custom durations
- Add item substitutions
- View simulated SMS notifications

## About

This demo was built by [Ground Ctrl](https://groundctrl.space/) - we help businesses build modern web applications and digital experiences.

## License

This project is a demonstration application for Sands Catering.
