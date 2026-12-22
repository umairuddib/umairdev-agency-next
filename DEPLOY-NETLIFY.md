# UmairDev Agency — Netlify Deploy Steps

## Before deploy (Umair khud karega)
Netlify site banate waqt / Site settings > Environment variables mein ye 4 vars set karo.
Values chat/code mein kabhi mat likho:
- DASHBOARD_PASSWORD — dashboard login password (tumhara apna)
- SESSION_SECRET — lambi random string
- LEADS_WEBHOOK_URL — Google Sheet Apps Script Web app URL
- LEADS_WEBHOOK_SECRET — wahi random key jo Apps Script code mein likhi hai

## Deploy option A: GitHub (recommended, auto-deploy)
1. Zip extract karke code GitHub repo mein push karo (Excel/leads/.env .gitignore se bahar hain).
2. Netlify > Add new site > Import from Git > repo select karo.
3. Build command: npm run build | Publish directory: .next (netlify.toml se auto aa jayega)
4. Environment variables upar wale 4 set karo, phir Deploy.

## Deploy option B: Manual zip
Netlify manual drag-drop static sites ke liye hai; Next.js API routes ke liye
GitHub import ya Netlify CLI chahiye. CLI se:
  npm install -g netlify-cli
  netlify login
  netlify init
  netlify env:set DASHBOARD_PASSWORD ... (har var isi tarah, value khud type karo)
  netlify deploy --build --prod

## Deploy ke baad check
1. Home, Services, Portfolio, AI Team (17 agents), Contact pages khul rahe hain
2. Contact form se test lead bhejo — Google Sheet mein row aani chahiye
3. /dashboard par login page aaye, sahi password se report khule
4. Bina login /api/leads aur /api/report 401 dein
5. Mobile par hamburger menu kaam kare
