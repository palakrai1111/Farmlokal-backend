FARMLOKAL BACKEND ASSIGNMENT

## Overview

This project is a backend service built for the FarmLokal Backend Engineering Assignment.
The focus is on scalability, performance, reliability, and clean system design using MySQL and Redis.

## Tech Stack 

- Node.js (Express)
- MySQL
- Redis
- JavaScript
- Axios

## Authentication (OAuth2 – Client Credentials)

OAuth2 Client Credentials–style flow implemented.

Access tokens are cached in Redis with TTL to reduce OAuth provider calls. In production systems, token refresh can be protected using Redis-based locks (SETNX) to prevent race conditions during concurrent refresh attempts.

### Endpoint
GET /auth/token

## Product Listing API
### Endpoint
GET /products


## Features 

- Cursor-based pagination (`id > cursor`)
- Sorting, search, and filters
- Redis caching for low-latency responses
- Designed for large datasets (1M+ records)

### Indexing
- Primary key index on `id`
- Additional index on `category` for faster filtering

## External API Integrations
### Synchronous API
 
- External API integrated using Axios
- Timeout and retry logic implemented

### Endpoint 
GET /external/price

## Webhook / Callback API

Webhook endpoint with Redis-based idempotency
Duplicate events are safely ignored to ensure safe retries

### Endpoint 
POST /webhook/order

## Performance & Reliability 

- Redis caching (products, OAuth tokens, webhook events)
- Rate limiting (60 requests per minute per IP)
- Minimal database queries using cursor pagination


## Configuration & Security 

Sensitive configuration such as database credentials and Redis connection details are managed using environment variables (.env) and are not hardcoded in the codebase.

## How to Run Locally 
npm install
node src/app.js

Server runs on:
http://localhost:3000


## Deployment 

The backend is deployed on Render.

The deployed URL is included below.
Deployed URL: 
https://farmlokal-backend-epdn.onrender.com

Note: MySQL is hosted on Railway and accessed via public proxy; Redis is hosted on Upstash with TLS.



## Design Notes 

- Redis is used as an in-memory store to improve performance.
- OAuth provider is mocked to focus on flow correctness.
- Emphasis on real-world backend reliability patterns.