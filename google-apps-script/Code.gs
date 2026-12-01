const SHEET_NAME = 'Appointment Enquiries';
const HEADERS = [
  'Submitted at',
  'Name',
  'Phone',
  'Email',
  'Service',
  'Preferred date',
  'Appointment note',
  'Consent'
];
const ALLOWED_SERVICES = new Set([
  '',
  'implants',
  'rct',
  'dentures',
  'braces',
  'scaling',
  'crowns-bridges',
  'smile-designing',
  'cosmetic-dentistry'
]);

function doPost(e) {
  try {
    const values = e && e.parameter;
    if (!values) throw new Error('Missing form values');
    if (cleanText(values.website, 200)) {
      return renderResult(false, 'We could not accept this enquiry. Please contact the clinic by phone or WhatsApp.');
    }

    const name = cleanText(values.name, 100);
    const phone = cleanText(values.phone, 30);
    const email = cleanText(values.email, 254);
    const service = cleanText(values.service, 40);
    const preferredDate = cleanText(values.date, 10);
    const message = cleanText(values.message, 1000);
    const consent = values.consent === 'yes';

    if (!name || !phone || !consent) {
      return renderResult(false, 'Please provide your name and phone number and agree to the consent statement.');
    }
    if (!/^[0-9+().\-\s]{7,30}$/.test(phone) || phone.replace(/\D/g, '').length < 7 ||
        phone.replace(/\D/g, '').length > 15) {
      return renderResult(false, 'Please enter a valid phone number.');
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return renderResult(false, 'Please enter a valid email address or leave it blank.');
    }
    if (!ALLOWED_SERVICES.has(service)) {
      return renderResult(false, 'Please select a valid service.');
    }
    if (preferredDate && !isValidDate(preferredDate)) {
      return renderResult(false, 'Please enter a valid preferred date.');
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) throw new Error('The bound spreadsheet is unavailable');

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      let sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(HEADERS);
        sheet.setFrozenRows(1);
      }

      sheet.appendRow([
        new Date(),
        safeCell(name),
        safeCell(phone),
        safeCell(email),
        safeCell(service),
        safeCell(preferredDate),
        safeCell(message),
        'Yes'
      ]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    return renderResult(true, 'Your enquiry has been saved. The clinic will contact you to confirm availability.');
  } catch (error) {
    console.error(error);
    return renderResult(false, 'We could not save your enquiry. Please contact the clinic by phone or WhatsApp.');
  }
}

function cleanText(value, maxLength) {
  const text = String(value || '').trim();
  if (text.length > maxLength) throw new Error('Form field exceeds its allowed length');
  return text;
}

function safeCell(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function isValidDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function renderResult(success, message) {
  const title = success ? 'Enquiry received' : 'Enquiry not sent';
  const color = success ? '#176b43' : '#9b2c2c';
  return HtmlService.createHtmlOutput(
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>' + title + '</title><style>' +
    'body{font:16px/1.6 Arial,sans-serif;background:#f3f7fc;color:#0b1e43;margin:0;padding:32px}' +
    'main{max-width:560px;margin:8vh auto;background:#fff;border:1px solid #e1e9f5;border-radius:16px;padding:32px}' +
    'h1{color:' + color + ';font-size:24px}p{margin-bottom:0}' +
    '</style></head><body><main><h1>' + title + '</h1><p>' + message + '</p></main></body></html>'
  ).setTitle(title);
}
