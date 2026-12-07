# Assignment 10 — APIs and Endpoints

Each question has an isolated `db.json`, `index.html`, and `app.js` in its own folder. Start each JSON Server from that question's folder using the port below; never point one question at another question's database.

| Question | Port | Command (run inside its folder) |
|---|---:|---|
| Q1 Live search | 3001 | `npx json-server --watch db.json --port 3001` |
| Q2 Employee status | 3002 | `npx json-server --watch db.json --port 3002` |
| Q3 Task manager | 3003 | `npx json-server --watch db.json --port 3003` |
| Q4 Multi-API dashboard | 3004 | `npx json-server --watch db.json --port 3004` |
| Q5 Timetable | 3005 | `npx json-server --watch db.json --port 3005` |
| Q6 Registration | 3006 | `npx json-server --watch db.json --port 3006` |

Open the matching `index.html` in a browser. Q1/Q3 use jQuery AJAX, Q2 uses XMLHttpRequest GET/PATCH with rollback, Q4 uses Fetch and Promise.all, Q5 uses Fetch with a day query, and Q6 uses Axios GET duplicate-check followed by POST. Each database contains at least five sample records. For reliable local development, serve the HTML files from a local static server and ensure JSON Server CORS is available.