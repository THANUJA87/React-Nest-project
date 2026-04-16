# API Contracts (Initial Slice)

Base URL: `/api`

## Auth

- `POST /auth/register`
  - body: `{ "email": "x@y.com", "password": "12345678", "role": "BUYER|SELLER|ADMIN" }`
  - response: `{ "accessToken": "...", "refreshToken": "..." }`

- `POST /auth/login`
  - body: `{ "email": "x@y.com", "password": "12345678" }`
  - response: `{ "accessToken": "...", "refreshToken": "..." }`

- `POST /auth/refresh`
  - body: `{ "refreshToken": "..." }`
  - response: `{ "accessToken": "...", "refreshToken": "..." }`

- `POST /auth/logout`
  - body: `{ "refreshToken": "..." }`
  - response: `{ "success": true }`

- `GET /auth/me`
  - headers: `Authorization: Bearer <accessToken>`
  - response: `{ "sub": "...", "email": "...", "role": "..." }`

## Stores

- `GET /stores`
  - response: approved stores list

- `POST /stores`
  - headers: `Authorization: Bearer <seller/admin access token>`
  - body: `{ "name": "Store Name", "logoUrl": "https://...", "description": "..." }`
  - response: created store

## Products

- `GET /products?page=1&limit=20&q=shirt&storeId=...`
  - response:
    - `{ items: Product[], page, limit, total, totalPages }`

- `POST /products`
  - headers: `Authorization: Bearer <seller/admin access token>`
  - body: `{ "storeId": "...", "title": "...", "description": "...", "price": 199.99, "stock": 12, "imageUrl": "https://..." }`
  - response: created product
