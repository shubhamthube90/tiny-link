import validator from 'validator'

export function isValidUrl(url) {
  // require protocol (http/https)
  return typeof url === 'string' && validator.isURL(url, { require_protocol: true })
}

export function isValidCode(code) {
  return typeof code === 'string' && /^[A-Za-z0-9]{6,8}$/.test(code)
}
