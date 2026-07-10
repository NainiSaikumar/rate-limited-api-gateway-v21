# Rate Limited API Gateway

A simple API Gateway built using Node.js, TypeScript, Express and Redis.

## Features

- Token Bucket Rate Limiting
- Redis Storage
- REST APIs
- Logging Middleware
- Error Handling
- Docker Support

## Run

```bash
npm install
npm run dev
```

## APIs

### Health

GET /health

### Check Rate Limit

POST /check

```json
{
  "apiKey": "user123",
  "endpoint": "/users"
}
```

### Reset Bucket

DELETE /admin/reset/:apiKey