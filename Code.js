function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Sample Project")
    .addItem("Open Sidebar", "showSidebar")
    .addToUi();
}

function showSidebar() {
  SpreadsheetApp.getUi().showSidebar(
    HtmlService.createHtmlOutputFromFile("Sidebar").setTitle("Sample Project")
  );
}

// 👇 THIS IS THE IMPORTANT ONE (Sheet → React table)
function getSheetTable() {
  const sh = SpreadsheetApp.getActiveSheet();
  const values = sh.getDataRange().getDisplayValues();

  if (!values || values.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = values[0]; // Row 1
  const rows = values.slice(1); // Row 2+

  return { headers, rows };
}
