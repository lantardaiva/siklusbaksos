// Siklus bersama: GET untuk semua pengunjung, POST (baca versi terbaru) dan PUT (simpan) hanya dengan kode admin.
import { pbkdf2, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';

const BERKAS = 'siklus.json';
const HASH = Buffer.from('/WXYz+cKjSxsDPdEFA2W2SbYF95kXFrlFyNn48S0n2I=', 'base64'); // sama dengan ADM di public/index.html
const PERAN = 'antro,apotek,cssd,metab,nonsteril,obgyn,obs,omloop,op,oprest,pd,pj,reg,rest,spj,sreg,steril,ttv,umum,visus';

const jawab = (isi, status = 200, cache = 'no-store') => Response.json(isi, { status, headers: { 'Cache-Control': cache } });
const aktif = () => process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN;
const versi = (etag) => etag.replace(/^W\//, '');

const kodeBenar = async (request) => {
  const kode = request.headers.get('x-kode-admin') ?? '';
  if (!/^[A-Z0-9]{10}$/.test(kode)) return false;
  return timingSafeEqual(await promisify(pbkdf2)(kode, 'siklusbaksos', 600000, 32, 'sha256'), HASH);
};

const baca = async (useCache) => {
  const b = await get(BERKAS, { access: 'private', useCache });
  return b ? { v: versi(b.blob.etag), sesi: await new Response(b.stream).json() } : { v: null };
};

const sah = (sesi) =>
  Array.isArray(sesi) && sesi.length === 4 &&
  sesi.every((x) => Array.isArray(x) && x.length === 8 && x.every((S) =>
    S && typeof S === 'object' && Object.keys(S).sort().join() === PERAN &&
    Object.values(S).every((a) => Array.isArray(a) && a.length <= 500 && a.every((n) => typeof n === 'string' && n.length <= 200))));

export async function GET() {
  if (!aktif()) return jawab({}, 503);
  return jawab(await baca(true), 200, 'public, max-age=0, s-maxage=30');
}

export async function POST(request) {
  if (!aktif()) return jawab({}, 503);
  if (!(await kodeBenar(request))) return jawab({}, 401);
  return jawab(await baca(false));
}

export async function PUT(request) {
  if (!aktif()) return jawab({}, 503);
  if (!(await kodeBenar(request))) return jawab({}, 401);
  const teks = await request.text();
  let isi;
  try { isi = teks.length < 1e6 && JSON.parse(teks); } catch {}
  if (!isi || !sah(isi.sesi) || !(isi.v === null || typeof isi.v === 'string')) return jawab({}, 400);
  try {
    // tanpa versi: hanya boleh membuat berkas pertama, tidak menimpa yang sudah ada
    const b = await put(BERKAS, JSON.stringify(isi.sesi), { access: 'private', contentType: 'application/json', ...(isi.v ? { ifMatch: isi.v, allowOverwrite: true } : {}) });
    return jawab({ v: versi(b.etag) });
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError || (!isi.v && (await baca(false)).v)) return jawab({}, 409);
    throw e;
  }
}
