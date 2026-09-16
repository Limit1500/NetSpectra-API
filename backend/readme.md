# NetSpectra — Backend

The backend of **NetSpectra**, a Network Device Intelligence Platform for processing network traffic observations, identifying devices, maintaining device intelligence, and exposing the results through a secure REST API.

The backend handles authentication, user management, network traffic processing, device classification, persistent storage, email verification, validation, and security.

---

## Features

- REST API built with Fastify and TypeScript
- PostgreSQL database with Prisma ORM
- JWT authentication with HTTP-only cookies
- Remember-me authentication sessions
- Argon2 password hashing
- Email-based verification for sensitive account operations
- Secure token generation and hashing
- Token expiration and automatic cleanup
- Request validation
- Centralized error handling
- API rate limiting
- CORS configuration
- Network traffic ingestion
- Vendor detection using MAC/OUI information
- Device classification based on accumulated evidence
- Device confidence calculation
- Persistent device scoring
- Configurable score decay
- Automated API tests

---

## Tech Stack

| Technology     | Purpose                    |
| -------------- | -------------------------- |
| **Node.js**    | Runtime                    |
| **TypeScript** | Backend development        |
| **Fastify**    | REST API                   |
| **PostgreSQL** | Database                   |
| **Prisma**     | ORM                        |
| **Argon2**     | Password and token hashing |
| **JWT**        | Authentication             |
| **Resend**     | Email delivery             |
| **Vitest**     | Testing                    |

---

## Architecture

The backend follows a modular architecture that separates HTTP handling, business logic, persistence, and infrastructure.

```text
backend/
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── config/
│   ├── database/
│   ├── errors/
│   ├── middleware/
│   ├── modules/
│   │   ├── auth/
│   │   ├── devices/
│   │   ├── traffic/
│   │   └── users/
│   ├── services/
│   ├── app.ts
│   └── server.ts
│
├── tests/
├── vendors/
├── generated/
├── .env.example
└── package.json
```

### Request flow

```text
Request
   │
   ▼
Route
   │
   ▼
Middleware / Validation
   │
   ▼
Controller
   │
   ▼
Service
   │
   ▼
Database Service
   │
   ▼
PostgreSQL
```

Controllers remain focused on HTTP concerns while business logic is handled by services.

---

## Network Intelligence

One of the main responsibilities of the backend is transforming network observations into persistent device intelligence.

A traffic observation can contain:

```json
{
  "macAddress": "AA:BB:CC:DD:EE:FF",
  "hostname": "device.local",
  "service": "http",
  "protocol": "tcp",
  "port": 80
}
```

The processing pipeline is:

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
 Score Update
      │
      ▼
Confidence Calculation
      │
      ▼
Database Persistence
```

### Device Classification

NetSpectra maintains scores for multiple device categories, including:

```text
Phone
Tablet
Laptop
Desktop
SmartTV
StreamingDevice
GameConsole
Router
AccessPoint
Switch
Printer
Scanner
Camera
SmartSpeaker
IoT
NAS
Server
Industrial
Gateway
Unknown
```

Instead of permanently assigning a device type after a single observation, classification is based on accumulated evidence.

For example:

```text
Laptop   17
Phone     3
Server    1
```

The strongest classification is used together with the total accumulated evidence to calculate device confidence.

### Score Decay

Device scores can decay over time so that older observations have less influence on the current classification.

```env
DECAY_MULTIPLIER=0.8
DECAY_INTERVAL=86400000
```

This allows device intelligence to adapt as network behavior changes.

---

## Authentication & Security

Authentication uses JWTs stored in HTTP-only cookies.

```text
Login
  │
  ▼
Credentials validation
  │
  ▼
JWT generation
  │
  ▼
HTTP-only cookie
  │
  ▼
Protected API routes
```

Security mechanisms include:

- Argon2 password hashing
- HTTP-only authentication cookies
- JWT expiration
- Remember-me session expiration
- Rate limiting
- CORS restrictions
- Request validation
- Centralized error handling
- Hashed email verification tokens
- Token expiration
- Automatic cleanup of expired tokens

Sensitive account operations such as changing account information or deleting an account require email verification.

---

## Database

NetSpectra uses **PostgreSQL** with **Prisma**.

The main database models are:

```text
users
email_tokens
devices
```

### Users

Stores:

- Username
- Password hash
- Email
- Account timestamps
- Account status

### Email Tokens

Temporary tokens used for sensitive account operations.

Tokens are:

1. randomly generated
2. hashed with Argon2
3. stored with an expiration time
4. associated with a specific user and operation

The raw token is sent through the verification email but is not stored directly in the database.

### Devices

Stores persistent device intelligence including:

- MAC address
- Vendor
- Device type
- Confidence
- Update count
- First/last seen timestamps
- Classification scores
- Last decay timestamp

---

## API Modules

The API is organized by domain:

```text
/auth
    Authentication and sessions

/user
    Account management and verification

/devices
    Device intelligence

/traffic
    Network traffic ingestion and processing
```

---

## Testing

The backend uses **Vitest** for automated API testing.

Tests cover areas such as:

- Valid requests
- Invalid authentication
- Invalid tokens
- Invalid credentials
- Protected endpoints
- Request validation
- User operations

Reusable test helpers are used for common authentication and request scenarios.

Run the tests with:

```bash
npm test
```

---

## Environment Variables

Create a `.env` file based on `.env.example`.

**Never commit `.env` files containing real credentials or secrets.**

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create `.env` using `.env.example` as a template.

### 3. Start PostgreSQL

Make sure PostgreSQL is running and the database specified by `DATABASE_URL` is available.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Apply database migrations

```bash
npx prisma migrate dev
```

### 6. Start the backend

```bash
npm run dev
```

The API runs by default on:

```text
http://localhost:3456
```

---

## Related Project

The NetSpectra frontend provides the web interface for interacting with this API.

```text
NetSpectra/
├── frontend/
└── backend/
```

See the frontend README for information about the Next.js application, UI architecture, and frontend setup.

---

## Development Status

NetSpectra is currently under development.

The backend already implements the core infrastructure for authentication, user management, network traffic processing, device classification, persistent device intelligence, email verification, and automated testing.

---

## License

This project is currently under development.
