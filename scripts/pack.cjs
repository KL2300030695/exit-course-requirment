const fs = require('node:fs'), z = require('node:zlib')
const buf = fs.readFileSync(0)
JSON.parse(buf)
process.stdout.write(z.brotliCompressSync(buf).toString('base64'))
