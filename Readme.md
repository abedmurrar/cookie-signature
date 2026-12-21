
# cookie-signature

  Sign and unsign cookies.

## This fork

This is [abedmurrar/cookie-signature](https://github.com/abedmurrar/cookie-signature),
a fork of [tj/node-cookie-signature](https://github.com/tj/node-cookie-signature)
used by [abedmurrar/express](https://github.com/abedmurrar/express). The `1.x`
branch gives exactly the result cookie-signature 1.2.2 gives, for every
input, and throws the same errors (a property test checks it against the npm
package). It differs only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS, with types in the
    shape of `@types/cookie-signature` 1.1.2
  * Node.js 22 or newer, and no dependencies
  * tests on `node:test`, with 100% coverage, and a benchmark against 1.2.2

`master` mirrors upstream.

It is not published to npm: abedmurrar/express vendors it.

## Example

```js
var cookie = require('cookie-signature');

var val = cookie.sign('hello', 'tobiiscool');
val.should.equal('hello.DGDUkGlIkCzPz+C0B064FNgHdEjox7ch8tOBGslZ5QI');

var val = cookie.sign('hello', 'tobiiscool');
cookie.unsign(val, 'tobiiscool').should.equal('hello');
cookie.unsign(val, 'luna').should.be.false;
```

## License

MIT.

See LICENSE file for details.
