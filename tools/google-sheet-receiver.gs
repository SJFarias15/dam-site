// Google Apps Script attached to the "DAM Leads" Google Sheet.
// Deployed as a Web app (Execute as: Me, Who has access: Anyone).
// Its URL is stored in Netlify as SHEETS_WEBHOOK_URL. The Netlify
// function posts each lead here; this appends one row.
const HEADERS = ["Received", "Name", "Email", "Phone", "Needs", "Revenue", "Budget", "International", "Notes", "Page", "Referrer"];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (err) { return ContentService.createTextOutput("bad json").setMimeType(ContentService.MimeType.TEXT); }
  sheet.appendRow([
    new Date(), p.name || "", p.email || "", p.phone || "",
    Array.isArray(p.needs) ? p.needs.join(", ") : (p.needs || ""),
    p.revenue || "", p.budget || "", p.international ? "Yes" : "",
    p.notes || "", p.page || "", p.referrer || ""
  ]);
  return ContentService.createTextOutput("ok").setMimeType(ContentService.MimeType.TEXT);
}

function doGet() { return ContentService.createTextOutput("DAM Leads receiver is running"); }
