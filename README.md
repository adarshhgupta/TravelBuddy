# TravelBuddy — Social Travel Matching Platform

A Spring Boot backend for a Tinder-style travel companion app with multi-layered trust & safety, real-time chat, group formation, and integrated trip booking.

## Tech Stack

| Layer | Technology |
|---|---|
| Language | Java 21 |
| Framework | Spring Boot 3.2 |
| Database | PostgreSQL 16 + Flyway |
| Cache / OTP | Redis |
| Auth | JWT (access + refresh tokens) |
| Real-time | WebSocket + STOMP |
| Storage | AWS S3 (presigned URLs) |
| API Docs | SpringDoc OpenAPI (Swagger UI) |
| Containerization | Docker + Docker Compose |

## Quick Start

```bash
# Start infrastructure
docker-compose up postgres redis -d

# Run the app
./mvnw spring-boot:run
```

Swagger UI: http://localhost:8080/swagger-ui.html

## Key Features

- **Multi-layer verification** — Govt ID, selfie liveness, college ID → auto-upgrades badge tier
- **Trust Score** — computed post-trip from mutual ratings
- **Swipe & Match** — LIKE / PASS / SUPERLIKE with mutual match detection
- **Group Formation** — admin-gated join approvals, women-only mode, badge tier gates
- **Real-time Chat** — WebSocket STOMP + async AI moderation
- **Safety** — SOS trigger, Guardian contacts, live location sharing, Guardian Mode
- **Booking** — verified vendor packages, split payments, Razorpay/Stripe webhook handler
- **Notifications** — real-time WebSocket push + persistent store

## Module Overview

```
src/main/java/com/travelbuddy/
├── config/          # Security, WebSocket, Redis config
├── controller/      # REST + WebSocket controllers (11 controllers)
├── dto/             # Request / Response records
├── entity/          # JPA entities (18 entities)
├── enums/           # Domain enums
├── exception/       # Global exception handler + custom exceptions
├── repository/      # Spring Data JPA repositories (18 repos)
├── security/        # JWT service + auth filter
└── service/         # Business logic (11 services)
```

## API Summary

| Domain | Endpoints |
|---|---|
| Auth | register, login, OTP send/verify, refresh, logout |
| Users | get, update profile, deactivate |
| Verification | govt-id, selfie, college-id, status |
| Discovery | feed, swipe, matches |
| Groups | create, search, join-request, approve/reject, remove member |
| Chat | messages CRUD + WebSocket `/ws` |
| Safety | SOS, guardian CRUD, location share |
| Vendors | list, get, packages |
| Booking | create, get, cancel |
| Payments | initiate, webhook, status |
| Reviews | user & vendor reviews |
| Notifications | list, mark read |

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/travelbuddy` | PostgreSQL URL |
| `DB_USERNAME` | `postgres` | DB user |
| `DB_PASSWORD` | `postgres` | DB password |
| `REDIS_HOST` | `localhost` | Redis host |
| `JWT_SECRET` | (see yml) | 32-byte hex JWT signing key |
| `AWS_S3_BUCKET` | `travelbuddy-uploads` | S3 bucket for uploads |
| `TWILIO_ACCOUNT_SID` | — | SOS SMS alerts |
| `AI_MODERATION_URL` | `http://localhost:8090/moderate` | AI chat moderation endpoint |
