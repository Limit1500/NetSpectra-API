# NetSpectra

### Network Device Intelligence Platform

NetSpectra is a full-stack platform that analyzes network traffic and builds persistent intelligence about devices connected to a network.

The system processes network observations such as **MAC addresses, vendors, hostnames, services, protocols and ports**, then uses accumulated evidence to classify devices and calculate their confidence over time.

> Built as a systems-oriented project to explore backend engineering, network data processing, security, database design and full-stack architecture.

---

## How It Works

```text
Network Traffic
      │
      ▼
   Validation
      │
      ▼
 Vendor Detection
      │
      ▼
Device Classification
      │
      ▼
 Score Accumulation
      │
      ▼
Confidence Calculation
      │
      ▼
Persistent Device Profile
```

Instead of treating every network observation independently, NetSpectra maintains a **persistent profile for each device** and continuously updates its classification based on new evidence.

### Example

```text
MAC: AA:BB:CC:DD:EE:FF
Vendor: Example Corp.

Scores:
  Laptop   17
  Phone     3
  Server    1

Detected Type: Laptop
Confidence: calculated from accumulated evidence
```

The scoring system also supports **time-based decay**, allowing older observations to gradually have less influence on the current classification.

---

## Architecture

```text
                 ┌──────────────────┐
                 │     Next.js      │
                 │     Frontend     │
                 └────────┬─────────┘
                          │
                       REST API
                          │
                 ┌────────▼─────────┐
                 │     Fastify      │
                 │      API         │
                 └────────┬─────────┘
                          │
              ┌───────────┼───────────┐
              │           │           │
              ▼           ▼           ▼
            Auth       Traffic      Devices
              │           │           │
              └───────────┼───────────┘
                          │
                    ┌─────▼─────┐
                    │  Prisma   │
                    └─────┬─────┘
                          │
                    ┌─────▼─────┐
                    │ PostgreSQL│
                    └───────────┘
```

The backend follows a modular architecture with separation between:

* HTTP routes and controllers
* Business logic
* Database access
* Authentication middleware
* Validation
* Infrastructure services

---

## Key Features

### Network Intelligence

* Network traffic ingestion
* MAC/OUI vendor detection
* Multi-signal device classification
* Persistent classification scores
* Confidence calculation
* Configurable score decay
* Device history and timestamps

### Backend

* REST API with Fastify
* Modular service architecture
* PostgreSQL + Prisma
* Request validation
* Centralized error handling
* Automated API testing

### Authentication & Security

* JWT authentication
* HTTP-only cookies
* Argon2 password hashing
* Protected routes
* Rate limiting
* CORS configuration
* Email verification for sensitive account operations
* Hashed and expiring verification tokens

### Frontend

* Next.js App Router
* TypeScript
* Tailwind CSS
* Authentication flows
* Device dashboard
* Account management
* Backend API integration

---

## Tech Stack

| Layer          | Technologies                             |
| -------------- | ---------------------------------------- |
| Frontend       | Next.js, React, TypeScript, Tailwind CSS |
| Backend        | Node.js, TypeScript, Fastify             |
| Database       | PostgreSQL, Prisma                       |
| Authentication | JWT, HTTP-only Cookies, Argon2           |
| Email          | Resend                                   |
| Testing        | Vitest                                   |

---

## Project Structure

```text
NetSpectra/
│
├── frontend/
│   ├── src/
│   └── README.md
│
└── backend/
    ├── src/
    ├── prisma/
    ├── tests/
    ├── vendors/
    └── README.md

```

---

## Engineering Focus

NetSpectra combines several areas of software engineering in a single system:

* **Backend architecture** — modular services, controllers, middleware and database layers
* **Network programming concepts** — MAC addresses, OUI/vendor identification, protocols, ports and network observations
* **Data processing** — normalization, scoring and multi-signal classification
* **State management** — persistent device intelligence that evolves with new observations
* **Security** — authentication, password hashing, token lifecycle and API protection
* **Database design** — relational models, indexes, relationships and persistent device state
* **Testing** — reusable helpers and automated API tests
* **Full-stack integration** — Next.js frontend communicating with a dedicated REST API

---

## Documentation

More detailed documentation is available in the individual applications:

* **[Frontend README](./frontend/README.md)**
* **[Backend README](./backend/README.md)**

---

## Status

🚧 NetSpectra is currently under active development.

The core architecture, authentication, user management, network traffic processing, device classification, persistent scoring, confidence calculation, email verification and backend testing are implemented.

---

## License

This project is currently under development.
