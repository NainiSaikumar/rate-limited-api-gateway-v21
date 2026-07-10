# System Architecture

## Overview

The Rate Limited API Gateway is built using Node.js, Express, TypeScript, and Redis. It protects APIs by limiting the number of requests each client can make using the Token Bucket algorithm.

## Components

- Express Server
- Redis
- Token Bucket Service
- Controllers
- Routes
- Middleware

## Request Flow

Client
   │
   ▼
Express Server
   │
   ▼
Logger Middleware
   │
   ▼
Rate Limit Controller
   │
   ▼
Token Bucket Service
   │
   ▼
Redis
   │
   ▼
Response