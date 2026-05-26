import { ENCODER_TYPES } from '../data/encoders';

export function base64Encode(input) {
  try {
    return btoa(unescape(encodeURIComponent(input)));
  } catch {
    return 'Error: Invalid input for Base64 encoding';
  }
}

export function base64Decode(input) {
  try {
    return decodeURIComponent(escape(atob(input)));
  } catch {
    return 'Error: Invalid Base64 input';
  }
}

export function urlEncode(input) {
  return encodeURIComponent(input);
}

export function urlDecode(input) {
  try {
    return decodeURIComponent(input);
  } catch {
    return 'Error: Invalid URL-encoded input';
  }
}

export function doubleUrlEncode(input) {
  return encodeURIComponent(encodeURIComponent(input));
}

export function hexEncode(input) {
  return Array.from(input)
    .map((char) => char.charCodeAt(0).toString(16).padStart(2, '0'))
    .join('');
}

export function hexDecode(input) {
  try {
    const hex = input.replace(/\s/g, '');
    return hex
      .match(/.{1,2}/g)
      .map((byte) => String.fromCharCode(parseInt(byte, 16)))
      .join('');
  } catch {
    return 'Error: Invalid hex input';
  }
}

export function utf16PowerShellEncode(input) {
  const utf16Bytes = [];
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    utf16Bytes.push(code & 0xff);
    utf16Bytes.push((code >> 8) & 0xff);
  }
  const uint8 = new Uint8Array(utf16Bytes);
  let binary = '';
  uint8.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary);
}

export function htmlEntityEncode(input) {
  return Array.from(input)
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code > 127 || '<>&"\''.includes(char)) {
        return `&#${code};`;
      }
      return char;
    })
    .join('');
}

export function unicodeEncode(input) {
  return Array.from(input)
    .map((char) => {
      const code = char.charCodeAt(0);
      if (code > 127) {
        return `\\u${code.toString(16).padStart(4, '0')}`;
      }
      return char;
    })
    .join('');
}

export function reverseString(input) {
  return Array.from(input).reverse().join('');
}

export function applyEncoder(type, input) {
  const encoders = {
    [ENCODER_TYPES.BASE64]: base64Encode,
    [ENCODER_TYPES.URL_ENCODE]: urlEncode,
    [ENCODER_TYPES.DOUBLE_URL_ENCODE]: doubleUrlEncode,
    [ENCODER_TYPES.HEX]: hexEncode,
    [ENCODER_TYPES.UTF16_POWERSHELL]: utf16PowerShellEncode,
    [ENCODER_TYPES.HTML_ENTITY]: htmlEntityEncode,
    [ENCODER_TYPES.UNICODE]: unicodeEncode,
    [ENCODER_TYPES.REVERSE]: reverseString,
  };

  const encoder = encoders[type];
  if (!encoder) return 'Error: Unknown encoder type';
  return encoder(input);
}

export function applyDecoder(type, input) {
  const decoders = {
    [ENCODER_TYPES.BASE64]: base64Decode,
    [ENCODER_TYPES.URL_ENCODE]: urlDecode,
    [ENCODER_TYPES.HEX]: hexDecode,
  };

  const decoder = decoders[type];
  if (!decoder) return 'Decoding not supported for this encoder type';
  return decoder(input);
}
