/**
 * Builds the web-ready 2K–4K photography set from the original assets.
 *
 * Sources (kept outside /public so raw files are never shipped):
 *  - assets-source/*.jpg          Ragam Enterprises product photography (IndiaMART)
 *  - assets-source/stock/*.jpg    Pexels licensed photography & Wikimedia Commons
 *
 * Run: node scripts/process-images.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = process.cwd()
const orig = path.join(root, 'assets-source')
const stock = path.join(orig, 'stock')
const outProducts = path.join(root, 'public/images/products')
const outReal = path.join(root, 'public/images/real')

fs.mkdirSync(outProducts, { recursive: true })
fs.mkdirSync(outReal, { recursive: true })

const MASTER = { width: 2400, height: 1800 }

async function writeCard(buffer, name) {
  await sharp(buffer).resize(MASTER.width, MASTER.height, { fit: 'fill' }).webp({ quality: 82, effort: 6 }).toFile(path.join(outProducts, `${name}.webp`))
  await sharp(buffer).resize(800, 600, { fit: 'fill' }).webp({ quality: 78, effort: 6 }).toFile(path.join(outProducts, `${name}-sm.webp`))
  console.log('card', name)
}

async function writeReal(buffer, name, width, height, quality = 84) {
  await sharp(buffer).resize(width, height, { fit: 'cover' }).webp({ quality, effort: 5 }).toFile(path.join(outReal, `${name}.webp`))
  console.log('real', name, `${width}x${height}`)
}

async function run() {
  /* ----------------------------- 2-pin (Pexels) ---------------------------- */
  {
    const buf = await sharp(path.join(stock, 'pexels-4097207.jpg'))
      .extract({ left: 760, top: 220, width: 2000, height: 1500 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.02, saturation: 0.98 })
      .sharpen({ sigma: 0.85, m: 0.45 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, '2-pin-power-cords')
  }

  /* ------------------- 3-pin (Ragam IndiaMART, upscaled) ------------------- */
  {
    const up = await sharp(path.join(orig, '3-pin-power-cord.jpg'))
      .resize(1460, 1460, { kernel: 'lanczos3' })
      .sharpen({ sigma: 1.2, m: 1.0 })
      .modulate({ brightness: 1.015, saturation: 0.9 })
      .png()
      .toBuffer()
    const canvas = await sharp({ create: { width: MASTER.width, height: MASTER.height, channels: 3, background: '#ffffff' } })
      .composite([{ input: up, gravity: 'center' }])
      .jpeg({ quality: 96 })
      .toBuffer()
    await writeCard(canvas, '3-pin-power-cords')
  }

  /* ------------------ Computer cords (Ragam IndiaMART, upscaled) ----------- */
  {
    const up = await sharp(path.join(orig, 'computer-cords.jpg'))
      .resize(2080, 1383, { kernel: 'lanczos3' })
      .sharpen({ sigma: 1.45, m: 1.3 })
      .modulate({ brightness: 1.02, saturation: 0.93 })
      .png()
      .toBuffer()
    const canvas = await sharp({ create: { width: MASTER.width, height: MASTER.height, channels: 3, background: '#ffffff' } })
      .composite([{ input: up, gravity: 'center' }])
      .jpeg({ quality: 96 })
      .toBuffer()
    await writeCard(canvas, 'computer-cords')
  }

  /* ------------------ Audio & video (Pexels colour cables) ----------------- */
  {
    const buf = await sharp(path.join(stock, 'pexels-10149816.jpg'))
      .extract({ left: 0, top: 650, width: 2800, height: 2100 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.03, saturation: 0.95 })
      .sharpen({ sigma: 0.8, m: 0.4 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, 'audio-video-cords')
  }

  /* -------------------- Plastic power cords (Pexels) ----------------------- */
  {
    const buf = await sharp(path.join(stock, 'pexels-3639031.jpg'))
      .extract({ left: 180, top: 0, width: 2489, height: 1867 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.03, saturation: 0.92 })
      .sharpen({ sigma: 0.8, m: 0.4 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, 'plastic-power-cords')
  }

  /* --------------- Home appliance harness (Pexels wire bundles) ------------ */
  {
    const buf = await sharp(path.join(stock, 'pexels-5658527.jpg'))
      .extract({ left: 0, top: 1080, width: 2800, height: 2100 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.05, saturation: 0.95 })
      .sharpen({ sigma: 0.85, m: 0.45 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, 'home-appliances-wiring-harness')
  }

  /* ------------- Multi-colour wire harness (Ragam, upscaled) --------------- */
  {
    const up = await sharp(path.join(orig, 'multi-color-wire-harness.jpg'))
      .resize(1275, 1700, { kernel: 'lanczos3' })
      .sharpen({ sigma: 1.0, m: 0.75 })
      .modulate({ brightness: 1.02, saturation: 0.92 })
      .png()
      .toBuffer()
    const canvas = await sharp({ create: { width: MASTER.width, height: MASTER.height, channels: 3, background: '#ffffff' } })
      .composite([{ input: up, gravity: 'center' }])
      .jpeg({ quality: 96 })
      .toBuffer()
    await writeCard(canvas, 'multi-color-wire-harness-assembly')
  }

  /* ---------------- Multi-core PVC cable (Pexels copper strands) ----------- */
  {
    const buf = await sharp(path.join(stock, 'pexels-28286038.jpg'))
      .extract({ left: 260, top: 0, width: 2096, height: 1572 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.04, saturation: 1.02 })
      .sharpen({ sigma: 0.8, m: 0.45 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, 'multi-core-round-pvc-cables')
  }

  /* ------------------------- Ribbon cable (Wikimedia) ---------------------- */
  {
    const buf = await sharp(path.join(stock, 'ribbon-idc.jpg'))
      .extract({ left: 0, top: 0, width: 2135, height: 1601 })
      .resize(MASTER.width, MASTER.height, { kernel: 'lanczos3' })
      .modulate({ brightness: 1.03, saturation: 1.06 })
      .sharpen({ sigma: 0.7, m: 0.35 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeCard(buf, 'ribbon-cables')
  }

  /* --------------------- Real section & hero photography ------------------- */

  // Copper wire coils — hero main tile / materials
  {
    const buf = await sharp(path.join(stock, 'pexels-11133641.jpg'))
      .resize(2000, 1250, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 1.02, saturation: 0.94 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'copper-coils', 2000, 1250)
  }

  // PVC granules — hero tile & capabilities
  {
    const buf = await sharp(path.join(stock, 'pexels-14745095.jpg'))
      .extract({ left: 0, top: 1020, width: 2800, height: 2100 })
      .resize(1600, 1200, { fit: 'fill' })
      .modulate({ brightness: 1.03, saturation: 0.95 })
      .sharpen({ sigma: 0.7, m: 0.35 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'pvc-granules', 1600, 1200)
  }

  // Wire bundles — hero tile
  {
    const buf = await sharp(path.join(stock, 'pexels-5658527.jpg'))
      .extract({ left: 0, top: 1080, width: 2800, height: 2100 })
      .resize(1600, 1200, { fit: 'fill' })
      .modulate({ brightness: 1.05, saturation: 0.95 })
      .sharpen({ sigma: 0.8, m: 0.4 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'wire-bundles', 1600, 1200)
  }

  // Cable coils on a production rack — capabilities feature
  {
    const buf = await sharp(path.join(stock, 'pexels-40336759.jpg'))
      .resize(1200, 1500, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 0.98, saturation: 0.85 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'cables-rack', 1200, 1500)
  }

  // Cable reels in a manufacturing plant — quality feature
  {
    const buf = await sharp(path.join(stock, 'pexels-30367510.jpg'))
      .resize(2560, 1440, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 0.97, saturation: 0.82 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'cable-reels', 2560, 1440)
  }

  // Cable reels stacked outdoors — quality inset
  {
    const buf = await sharp(path.join(stock, 'pexels-20609457.jpg'))
      .resize(1200, 900, { fit: 'cover', position: 'centre' })
      .modulate({ brightness: 1.02, saturation: 0.9 })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'cable-reels-outdoor', 1200, 900)
  }

  // Neon plug & socket — contact banner
  {
    const buf = await sharp(path.join(stock, 'pexels-14071432.jpg'))
      .resize(2400, 1600, { fit: 'cover', position: 'centre' })
      .jpeg({ quality: 95 })
      .toBuffer()
    await writeReal(buf, 'neon-plug', 2400, 1600)
  }

  /* --------------- Additional cable & power range (from IndiaMART) ---------- */

  async function writePhotoCard(fileName, cardName, options = {}) {
    const { quality = 94, sharpen = null, modulate = null, position = 'centre' } = options
    let img = sharp(path.join(stock, fileName))
      .rotate()
      .resize(MASTER.width, MASTER.height, { fit: 'cover', position })
    if (modulate) img = img.modulate(modulate)
    if (sharpen) img = img.sharpen(sharpen)
    const buf = await img.jpeg({ quality }).toBuffer()
    await writeCard(buf, cardName)
  }

  // Power Supply Cords — IEC power cord coil
  await writePhotoCard('commons-us-iec-cord.jpg', 'power-supply-cords', { position: 'centre', quality: 94 })
  // Extension Cords — multi-socket extension board
  await writePhotoCard('pexels-39234197.jpg', 'extension-cords', { modulate: { brightness: 1.02 }, quality: 94 })
  // DC Power Cords — 2.1 mm DC barrel plug
  await writePhotoCard('commons-dc-plug.jpg', 'dc-power-cords', { quality: 94 })
  // Harness Cords — loomed blue cable harness
  await writePhotoCard('commons-cable-harness.jpg', 'harness-cords', { modulate: { brightness: 1.03 }, quality: 94 })
  // Connector Cables — BNC connector on coaxial cable
  await writePhotoCard('commons-bnc-cable.jpg', 'connector-cables', { quality: 94 })
  // HDMI Cables — coiled HDMI cable
  await writePhotoCard('commons-hdmi-cable.jpg', 'hdmi-cables', { modulate: { brightness: 1.03 }, quality: 94 })
  // SATA Cables — SATA cable with connector (750×500 public-domain source, upscaled)
  await writePhotoCard('commons-sata-cable.jpg', 'sata-cables', { sharpen: { sigma: 1.05, m: 0.7 }, quality: 96 })
  // VGA Cables — moulded blue VGA connector
  await writePhotoCard('commons-vga-cable.jpg', 'vga-cables', { quality: 94 })
  // USB Adapter Cables — USB A & B cable
  await writePhotoCard('commons-usb-cable.jpg', 'usb-adapter-cables', { quality: 94 })
  // RCA Cables — colour-coded RCA plugs
  await writePhotoCard('commons-rca-cable.jpg', 'rca-cables', { quality: 94 })
  // Auxiliary Cables — 3.5 mm TRS plug
  await writePhotoCard('commons-aux-cable.jpg', 'auxiliary-cables', { quality: 94 })
  // Microphone Cables — XLR / audio connectors
  await writePhotoCard('commons-microphone-cable.jpg', 'microphone-cables', { quality: 94 })
  // ESD Grounding Cords — antistatic wrist strap with coiled grounding cord
  await writePhotoCard('commons-esd-grounding.jpg', 'esd-grounding-cords', { modulate: { brightness: 1.02 }, quality: 94 })
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
