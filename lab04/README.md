# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | Aimmika Jankoth|
| **Nickname** | Emmy |
| **Student ID** | 692115047 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/hello` | 200, a hello message |
| `GET /api/shop` | 200, the shop |
| `GET /api/menu` | 200, all 9 menu items |
| `GET /api/menu?category=drink` | 200, only the drinks |
| `GET /api/menu/:id` | 200, one item; 404 for an unknown id |
| `POST /api/orders` | 201, the new order; 400 for an unknown item or a bad qty |
| `GET /api/orders` | 200, all orders |
| `DELETE /api/orders/:id` | 204, no body; 404 for an unknown id |
| any other `/api` address | 404, an error message | 

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](screenshot.png)

## What I learned today

400 is invalid data and 404 means you the url doesn't exist or wrong URL.

## AI-use statement

i used claude to debug some bug.
