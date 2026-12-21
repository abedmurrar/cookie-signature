// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The signatures are those of @types/cookie-signature 1.1.2
// (DefinitelyTyped, MIT), so code typed against it compiles unchanged.

import type { CipherKey } from 'node:crypto'

export = cookieSignature

declare const cookieSignature: {
  /** Sign `value` with `secret`: `value + '.' + ` its HMAC-SHA256 in base64, without padding. */
  sign(value: string, secret: CipherKey): string
  /** The value `input` was signed from, or `false` when the signature isn't `secret`'s. */
  unsign(value: string, secret: CipherKey): string | false
}
