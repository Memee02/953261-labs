# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | Aimmika Jankoth |
| **Nickname** | Emmy |
| **Student ID** | _692115047_ |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `shop`, `items` |
| `/menu/:id` | `item.ejs` or `404.ejs` | `title`, `shop`, `item` (when found) |
| `/about` | `about.ejs` | `title`, `shop` |
| Any unknown address | `404.ejs` | `title`, `shop` |

## Screenshot

_Take a screenshot of your /menu page: save it as `screenshot.png` in lab05 and it shows here._

![My Kad Café menu page](screenshot.png)

## What I learned today

`<% %>` runs JavaScript without printing it, `<%= %>` prints an escaped value for safe display, and `<%- %>` prints unescaped output or includes a template. We use partials to reuse common page sections, such as the head, header, and footer, so the layout stays consistent and easier to maintain.

## AI-use statement

I used copilot to help me debug some code that i can not do it by myself
