export const ENCODER_TYPES = {
  BASE64: 'base64',
  URL_ENCODE: 'url_encode',
  DOUBLE_URL_ENCODE: 'double_url_encode',
  HEX: 'hex',
  UTF16_POWERSHELL: 'utf16_powershell',
  HTML_ENTITY: 'html_entity',
  UNICODE: 'unicode',
  REVERSE: 'reverse',
};

export const ENCODER_LABELS = {
  [ENCODER_TYPES.BASE64]: 'Base64',
  [ENCODER_TYPES.URL_ENCODE]: 'URL Encode',
  [ENCODER_TYPES.DOUBLE_URL_ENCODE]: 'Double URL Encode',
  [ENCODER_TYPES.HEX]: 'Hex Encode',
  [ENCODER_TYPES.UTF16_POWERSHELL]: 'UTF-16 PowerShell',
  [ENCODER_TYPES.HTML_ENTITY]: 'HTML Entity',
  [ENCODER_TYPES.UNICODE]: 'Unicode Escape',
  [ENCODER_TYPES.REVERSE]: 'Reverse String',
};

export const ENCODER_DESCRIPTIONS = {
  [ENCODER_TYPES.BASE64]: 'Encodes input to Base64 format. Commonly used for encoding payloads.',
  [ENCODER_TYPES.URL_ENCODE]: 'URL-encodes special characters. Used for web-based payload injection.',
  [ENCODER_TYPES.DOUBLE_URL_ENCODE]: 'Double URL-encodes input. Bypasses some WAF filters.',
  [ENCODER_TYPES.HEX]: 'Converts input to hexadecimal representation.',
  [ENCODER_TYPES.UTF16_POWERSHELL]: 'Converts to UTF-16LE and Base64 for PowerShell -EncodedCommand.',
  [ENCODER_TYPES.HTML_ENTITY]: 'Converts characters to HTML entity references.',
  [ENCODER_TYPES.UNICODE]: 'Converts to Unicode escape sequences (\\uXXXX format).',
  [ENCODER_TYPES.REVERSE]: 'Reverses the input string. Simple obfuscation technique.',
};
