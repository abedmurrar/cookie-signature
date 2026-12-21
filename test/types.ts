// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import cookieSignature = require('..')
import implementation = require('../src/index')

const sign1: typeof implementation.sign = cookieSignature.sign
const sign2: typeof cookieSignature.sign = implementation.sign
const unsign1: typeof implementation.unsign = cookieSignature.unsign
const unsign2: typeof cookieSignature.unsign = implementation.unsign
void [sign1, sign2, unsign1, unsign2]

// what code typed against @types/cookie-signature 1.1.2 writes (Express among it)
import { Buffer } from 'node:buffer'
import { sign, unsign } from '..'
const signed: string = sign('hello', 'secret')
const back: string | false = unsign(signed, Buffer.from('secret'))
void back

// @ts-expect-error the value is a string
sign(42, 'secret')
// @ts-expect-error unsign may give false
const always: string = unsign(signed, 'secret')
void always
