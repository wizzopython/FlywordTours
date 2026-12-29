const columns = ['submittedAt', 'status', 'name', 'phone', 'service', 'travelDate', 'message']

function cell(value = '') {
  // Stop spreadsheets from running visitor text as a formula. Plain phone numbers are safe.
  const text = /^[=+\-@\t\r]/.test(value) && !/^\+[\d\s().-]+$/.test(value) ? `'${value}` : value
  return `"${text.replaceAll('"', '""')}"`
}

export function toCsv(enquiries) {
  return '\ufeff' + [columns.join(','), ...enquiries.map((item) => columns.map((key) => cell(item[key])).join(','))].join('\r\n')
}

export function download(name, type, content) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  Object.assign(document.createElement('a'), { href: url, download: name }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
