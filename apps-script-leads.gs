/**
 * Receives confirmed leads from the ElevenLabs restaurant voice agent
 * and appends them to the "Restaurant Voice Agent – Leads" sheet.
 *
 * Setup: open the sheet → Extensions → Apps Script → paste this →
 * set SECRET below → Deploy → New deployment → Web app
 * (Execute as: Me, Who has access: Anyone) → copy the /exec URL.
 */
const SECRET = 'CHANGE_ME_TO_A_LONG_RANDOM_STRING';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.secret !== SECRET) return json({ ok: false, error: 'unauthorized' });

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      new Date(),
      d.lead_type || '',
      d.customer_name || '',
      "'" + (d.phone || ''),          // keep leading zero
      d.items || '',
      d.order_type || '',
      d.address || '',
      d.reservation_date || '',
      d.reservation_time || '',
      d.party_size || '',
      d.special_instructions || '',
      'New',
    ]);
    return json({ ok: true, message: 'Lead saved' });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
