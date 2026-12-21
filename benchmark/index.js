'use strict'

// The fork against cookie-signature 1.2.2 on the same calls: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('cookie-signature-1.2.2')

const secret = 'keyboard cat'
const signed = reference.sign('s%3Aabc123', secret)
const cases = {
  'sign, short value': ['sign', ['abc123', secret]],
  'sign, session id': ['sign', ['s%3A' + 'x'.repeat(32), secret]],
  'unsign, valid': ['unsign', [signed, secret]],
  'unsign, wrong secret': ['unsign', [signed, 'another secret']]
}

async function main() {
  for (const [fn, args] of Object.values(cases)) {
    if (fork[fn](...args) !== reference[fn](...args)) throw new Error('different results for ' + fn)
  }

  const rows = []
  for (const [name, [fn, args]] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('1.2.2', () => reference[fn](...args))
    bench.add('fork', () => fork[fn](...args))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 1.2.2 (ops/s) | fork (ops/s) | fork / 1.2.2 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
