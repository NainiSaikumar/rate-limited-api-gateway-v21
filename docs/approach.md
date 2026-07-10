# Approach

## Objective

The objective of this project is to protect APIs from excessive traffic by implementing rate limiting.

## Algorithm Used

The Token Bucket algorithm is used.

- Every API key gets its own bucket.
- Each bucket contains a fixed number of tokens.
- One request consumes one token.
- Tokens are automatically refilled after a fixed interval.
- If no tokens are available, the request is rejected with HTTP 429.

## Why Token Bucket?

- Easy to implement
- Efficient
- Allows occasional traffic bursts
- Commonly used in production systems