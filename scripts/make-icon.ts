import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

const W = 128
const H = 128
const bg = [0x1d, 0x20, 0x21] // raw.bg0
const stripes = [
  [0xfa, 0xbd, 0x2f], // raw.yellow
  [0xfe, 0x80, 0x19], // raw.orange
  [0xfb, 0x49, 0x34], // raw.red
]

const px = Buffer.alloc(W * H * 3)
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const inDiamond = Math.abs(x - 64) + Math.abs(y - 64) < 44
    const band = Math.min(2, Math.max(0, Math.floor(((y - 20) / 88) * 3)))
    const c = inDiamond ? stripes[band] : bg
    px.set(c, (y * W + x) * 3)
  }
}

// PNG scanlines: one filter byte (0 = None) per row
const rows = Buffer.alloc((W * 3 + 1) * H)
for (let y = 0; y < H; y++) {
  rows[y * (W * 3 + 1)] = 0
  px.copy(rows, y * (W * 3 + 1) + 1, y * W * 3, (y + 1) * W * 3)
}

const crcTable = [...Array(256)].map((_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc = (buf: Buffer): number => {
  let c = 0xffffffff
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type: string, data: Buffer): Buffer => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data])
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc(body))
  return Buffer.concat([len, body, crcBuf])
}

const ihdr = Buffer.alloc(13)
ihdr.writeUInt32BE(W, 0)
ihdr.writeUInt32BE(H, 4)
ihdr[8] = 8 // bit depth
ihdr[9] = 2 // color type: truecolor RGB

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(rows)),
  chunk('IEND', Buffer.alloc(0)),
])
writeFileSync('icon.png', png)
console.log(`icon.png: ${png.length} bytes`)
