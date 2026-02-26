# Eman Bakery Management

Node.js/Express bakery management system with in-memory data store, REST API, and HTML frontend.

## Cursor Cloud specific instructions

### Architecture
- **Backend**: Express.js REST API (`src/app.js` entry, `src/server.js` starts server)
- **Frontend**: Static HTML/CSS/JS served from `public/`
- **Data store**: In-memory (Maps in `src/store/db.js`); seeded with sample products on startup

### Commands (from `package.json`)
| Task    | Command         |
|---------|-----------------|
| Dev     | `npm run dev`   |
| Start   | `npm start`     |
| Lint    | `npm run lint`  |
| Test    | `npm test`      |

### Notes
- `npm run dev` uses Node's built-in `--watch` flag for hot reloading (no nodemon needed).
- The app listens on port 3000 by default (override with `PORT` env var).
- No external database or Docker required; data resets on restart.
- Tests use `supertest` against the Express app directly (no running server needed).
