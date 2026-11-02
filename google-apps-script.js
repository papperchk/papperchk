/**
 * ==============================================================================
 * papperchk — Google Sheets Contact Form Connector
 * ==============================================================================
 * Target Spreadsheet:
 * https://docs.google.com/spreadsheets/d/1QM_ILo2GhZ1JdMCMHQxbFkQZnk-ZxOF6ykNHbm9lM9g/edit?usp=sharing
 * Spreadsheet ID: 1QM_ILo2GhZ1JdMCMHQxbFkQZnk-ZxOF6ykNHbm9lM9g
 *
 * HOW TO CONNECT IN 60 SECONDS:
 * 1. Open your sheet: https://docs.google.com/spreadsheets/d/1QM_ILo2GhZ1JdMCMHQxbFkQZnk-ZxOF6ykNHbm9lM9g/edit
 * 2. In Google Sheets menu, click: Extensions -> Apps Script
 * 3. Delete any code in the editor, paste this entire file, and click the Save icon (💾).
 * 4. At top right, click: Deploy -> New deployment
 * 5. Click the gear icon (⚙️) next to "Select type", choose "Web app"
 * 6. Set Description: "papperchk Lead Form"
 * 7. Set "Execute as": "Me"
 * 8. Set "Who has access": "Anyone"  <-- IMPORTANT: choose "Anyone"
 * 9. Click "Deploy", approve permissions if prompted.
 * 10. Copy the "Web app URL" (starts with https://script.google.com/macros/s/.../exec)
 * 11. Open index.html and paste that URL into:
 *     CONFIG.formEndpoint = "https://script.google.com/macros/s/AKfycbyp1xLte2jkwnIjncGn2_UIQe6SRKONTVIWXbuGyq4ERq_aJxf3_uJ8vkX3OF7GUeQP/exec";
 * ==============================================================================
 */

const SPREADSHEET_ID = "1QM_ILo2GhZ1JdMCMHQxbFkQZnk-ZxOF6ykNHbm9lM9g";
const SHEET_NAME = "Leads"; // Will create or use this tab

function doPost(e) {
  try {
    let data;
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter;
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    } else {
      data = {};
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    // Set up headers on first use
    if (sheet.getLastRow() === 0) {
      const headers = [
        "Timestamp",
        "Reference ID",
        "Name",
        "Company",
        "Work Email",
        "Phone Number",
        "Interest / Product",
        "Quantity",
        "Diary Setup",
        "Timeline & Message",
        "Bespoke Role",
        "Entry Point",
        "UTM Source",
        "UTM Medium",
        "UTM Campaign"
      ];
      sheet.appendRow(headers);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#F4F0E8");
      sheet.setFrozenRows(1);
    }

    const diarySetup = data.diary
      ? `${data.diary.coverFinish || ""} cover${data.diary.coverName ? ' · "' + data.diary.coverName + '"' : ""}`
      : "";

    const utm = data.utm || {};

    const row = [
      data.submittedAt || new Date().toISOString(),
      data.ref || ("PC-" + Date.now().toString(36).toUpperCase().slice(-6)),
      data.name || "",
      data.company || "",
      data.email || "",
      data.phone || "",
      data.product ? `${data.interest || ""} (${data.product})` : (data.interest || ""),
      data.quantity || "",
      diarySetup,
      data.message || "",
      data.bespokeProfession || "",
      data.entryPoint || "",
      utm.source || "",
      utm.medium || "",
      utm.campaign || ""
    ];

    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, ref: data.ref }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: "papperchk Google Sheets webhook active" }))
    .setMimeType(ContentService.MimeType.JSON);
}
