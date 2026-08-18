var KRC_SHEET_ID = '1hpoIqlANHOeYC6UhC7b7szCtcX_8201oq4ikZdg1ooY';
var KRC_TAB_NAME = 'Leads';
var KRC_NOTIFICATION_EMAIL = 'kishorradhikachildcare@gmail.com';

var KRC_HEADERS = [
  'Timestamp',
  'Name',
  'Phone',
  'Child Age',
  'Service',
  'Preferred Callback Time',
  'Message',
  'Page',
  'Source',
  'User Agent',
  'Status'
];

function doGet() {
  return jsonResponse({
    ok: true,
    message: 'KishorRadhika enquiry endpoint is active.'
  });
}

function doPost(e) {
  try {
    var body = parseRequestBody(e);
    var lead = normalizeLead(body, e);

    if (!lead.name || !lead.phone) {
      return jsonResponse({ ok: false, error: 'Name and phone are required.' });
    }

    if (!isValidPhone(lead.phone)) {
      return jsonResponse({ ok: false, error: 'Invalid phone number.' });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);

    try {
      var sheet = getLeadSheet();
      sheet.appendRow([
        new Date(),
        lead.name,
        lead.phone,
        lead.childAge,
        lead.service,
        lead.preferredTime,
        lead.message,
        lead.page,
        lead.source,
        lead.userAgent,
        'New'
      ]);
    } finally {
      lock.releaseLock();
    }

    sendLeadNotification(lead);

    return jsonResponse({ ok: true });
  } catch (err) {
    Logger.log(err);
    return jsonResponse({ ok: false, error: 'Unable to save enquiry.' });
  }
}

function sendLeadNotification(lead) {
  if (!KRC_NOTIFICATION_EMAIL) return;

  try {
    var subject = 'New enquiry - KishorRadhika Child Care Clinic';
    var lines = [
      'A new enquiry was submitted from the website.',
      '',
      'Name: ' + lead.name,
      'Phone: ' + lead.phone,
      'Child Age: ' + emptyFallback(lead.childAge),
      'Service: ' + emptyFallback(lead.service),
      'Preferred Callback Time: ' + emptyFallback(lead.preferredTime),
      'Message: ' + emptyFallback(lead.message),
      'Page: ' + emptyFallback(lead.page),
      'Source: ' + emptyFallback(lead.source),
      '',
      'This lead has also been saved in the Leads sheet.'
    ];

    MailApp.sendEmail(KRC_NOTIFICATION_EMAIL, subject, lines.join('\n'));
  } catch (err) {
    Logger.log('Lead saved, but notification email failed: ' + err);
  }
}

function parseRequestBody(e) {
  if (!e || !e.postData || !e.postData.contents) return {};

  var contents = e.postData.contents;
  var type = (e.postData.type || '').toLowerCase();

  if (type.indexOf('application/json') !== -1 || contents.trim().charAt(0) === '{') {
    return JSON.parse(contents);
  }

  return contents.split('&').reduce(function(result, pair) {
    var parts = pair.split('=');
    var key = decodeURIComponent(parts[0] || '').trim();
    var value = decodeURIComponent((parts[1] || '').replace(/\+/g, ' ')).trim();
    if (key) result[key] = value;
    return result;
  }, {});
}

function normalizeLead(body, e) {
  return {
    name: cleanText(body.name, 80),
    phone: cleanPhone(body.phone),
    childAge: cleanText(body.childAge, 40),
    service: cleanText(body.service, 80),
    preferredTime: cleanText(body.preferredTime, 40),
    message: cleanText(body.message, 500),
    page: cleanText(body.page, 160),
    source: cleanText(body.source || 'website-contact-form', 80),
    userAgent: cleanText(getHeader(e, 'User-Agent'), 240)
  };
}

function getLeadSheet() {
  var spreadsheet = SpreadsheetApp.openById(KRC_SHEET_ID);
  var sheet = spreadsheet.getSheetByName(KRC_TAB_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(KRC_TAB_NAME);
  }

  ensureHeaders(sheet);
  return sheet;
}

function ensureHeaders(sheet) {
  var range = sheet.getRange(1, 1, 1, KRC_HEADERS.length);
  var current = range.getValues()[0];
  var needsHeaders = current.every(function(cell) {
    return String(cell || '').trim() === '';
  });

  if (needsHeaders) {
    range.setValues([KRC_HEADERS]);
    sheet.setFrozenRows(1);
  }
}

function cleanText(value, maxLength) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanPhone(value) {
  return String(value || '').replace(/[^\d+]/g, '').trim().slice(0, 16);
}

function isValidPhone(value) {
  var digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

function getHeader(e, name) {
  var headers = (e && e.headers) || {};
  return headers[name] || headers[name.toLowerCase()] || '';
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function emptyFallback(value) {
  return value || '-';
}
