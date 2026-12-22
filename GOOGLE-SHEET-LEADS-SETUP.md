# Free Excel-style Leads Sheet (Google Sheets)

Umair ne free Excel wala option chuna hai. Google Sheets bilkul free hai, Excel jaisi hai, aur File > Download > Microsoft Excel (.xlsx) se Excel file bhi ban jati hai.

## Steps (Umair apne Google account mein karega)
1. sheets.google.com par nayi sheet banao, naam: UmairDev Leads
2. Pehli row mein ye headings likho: Date | Name | Business | Contact | Service | Message | Status
3. Extensions > Apps Script kholo, purana code delete karke neeche wala code paste karo.
4. Code mein SECRET wali jagah apni random key likho (wahi jo LEADS_WEBHOOK_SECRET mein rakho ge). Key chat mein mat bhejo.
5. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
6. Jo Web app URL mile, wahi LEADS_WEBHOOK_URL hai. Hosting par set karo.
7. LEADS_WEBHOOK_SECRET mein wahi key set karo jo code mein likhi.

## Apps Script code
```javascript
const SECRET = "YAHAN-APNI-RANDOM-KEY-LIKHO";
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) {
    return ContentService.createTextOutput(JSON.stringify({ok:false})).setMimeType(ContentService.MimeType.JSON);
  }
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  sheet.appendRow([data.date || new Date(), data.name || "", data.business || "", data.contact || "", data.service || "", data.message || "", data.status || "New"]);
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
```
