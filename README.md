# UmairDev Agency — Next.js

Frontend: React / Next.js App Router, 3D CSS cube, perspective cards, animated grid.
Backend: Next.js API routes `/api/leads` and `/api/report`, leads saved to `data/leads.json`.
Pages: Home, Services, 8 individual service pages, Portfolio, AI Team, About, Contact, Daily Report dashboard.

Run:
```
npm install
npm run dev
```
Open http://localhost:3000

Daily Excel report: `UmairDev-Daily-Report.xlsx` in this folder.
Update it with `python3 scripts/daily_report.py` after adding leads, or edit the Excel file directly.
Payment note: bank payment is handled by Umair personally. Final delivery only after Umair confirms payment received.

## Security / private dashboard
- `/dashboard`, `GET /api/leads` and `GET /api/report` require owner login. Set `DASHBOARD_PASSWORD` (and ideally `SESSION_SECRET`) as environment variables on the server — never in code or chat. See `.env.example`.
- Public pages never show client contact details or messages.
- Lead storage: `data/leads.json` works locally but serverless hosts have read-only/ephemeral filesystems. For a reliable deploy set `LEADS_WEBHOOK_URL` to a private webhook/database endpoint; without it the app falls back to the file, then `/tmp` (ephemeral), and returns an honest error if saving fails.
- `.gitignore` keeps Excel reports, backups, `.env` files and `data/leads.json` out of the repo.
