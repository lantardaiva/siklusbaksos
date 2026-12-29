// Siklus bersama: GET untuk semua pengunjung, POST (baca versi terbaru) dan PUT (simpan) hanya dengan kode admin.
import { pbkdf2, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { get, head, put, BlobNotFoundError, BlobPreconditionFailedError } from '@vercel/blob';

const BERKAS = 'siklus.json';
const HASH = Buffer.from('/WXYz+cKjSxsDPdEFA2W2SbYF95kXFrlFyNn48S0n2I=', 'base64'); // sama dengan ADM di public/index.html
const PERAN = 'antro,apotek,cssd,metab,nonsteril,obgyn,obs,omloop,op,oprest,pd,pj,reg,rest,spj,sreg,steril,ttv,umum,visus';

const jawab = (isi, status = 200, cache = 'no-store') => Response.json(isi, { status, headers: { 'Cache-Control': cache } });
const aktif = () => process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN;
const versi = (etag) => etag.replace(/^W\//, '');

// galat Blob diteruskan ke halaman, supaya admin tahu apa yang perlu diperbaiki di Vercel
const aman = (f) => async (request) => {
  try { return await f(request); } catch (e) { console.error(e); return jawab({ galat: String(e?.message ?? e).slice(0, 200) }, 502); }
};

const kodeBenar = async (request) => {
  const kode = request.headers.get('x-kode-admin') ?? '';
  if (!/^[A-Z0-9]{10}$/.test(kode)) return false;
  return timingSafeEqual(await promisify(pbkdf2)(kode, 'siklusbaksos', 600000, 32, 'sha256'), HASH);
};

const baca = async (useCache) => {
  let b;
  if (useCache) b = await get(BERKAS, { access: 'private' });
  else {
    // tanpa cache, Blob menjawab 400 (bukan 404) bila berkas belum ada, jadi keberadaannya diperiksa lewat head
    try { await head(BERKAS); } catch (e) { if (e instanceof BlobNotFoundError) return { v: null }; throw e; }
    // versi dari cache tetap aman: bila sudah usang, simpan ditolak dengan 409
    b = await get(BERKAS, { access: 'private', useCache: false }).catch(() => get(BERKAS, { access: 'private' }));
  }
  return b ? { v: versi(b.blob.etag), data: await new Response(b.stream).json() } : { v: null };
};

const teksPendek = (t, maks) => typeof t === 'string' && t.length <= maks;
const sahAcara = (a) =>
  a === undefined || (a && teksPendek(a.judul, 80) && teksPendek(a.nama, 100) && teksPendek(a.ket, 100) &&
    Number.isInteger(a.tahun) && Array.isArray(a.jam) && a.jam.length === 8 && a.jam.every((j) => /^\d\d\.\d\d–\d\d\.\d\d$/.test(j)));
const sahSesi = (S) =>
  S && typeof S === 'object' && Object.keys(S).sort().join() === PERAN &&
  Object.values(S).every((a) => Array.isArray(a) && a.length <= 500 && a.every((n) => teksPendek(n, 200)));
const sah = (data) =>
  Array.isArray(data) && data.length >= 1 && data.length <= 40 &&
  data.every((x) => x && typeof x === 'object' && teksPendek(x.nama, 80) && /^[A-Z]$/.test(x.tim) && /^[A-Z][a-z]+$/.test(x.hari) &&
    /^\d{1,2} [A-Z][a-z]+ \d{4}$/.test(x.tgl) && sahAcara(x.acara) && Array.isArray(x.sesi) && x.sesi.length === 8 && x.sesi.every(sahSesi));

export const GET = aman(async () => {
  if (!aktif()) return jawab({}, 503);
  return jawab(await baca(true), 200, 'public, max-age=0, s-maxage=30');
});

export const POST = aman(async (request) => {
  if (!aktif()) return jawab({}, 503);
  if (!(await kodeBenar(request))) return jawab({}, 401);
  return jawab(await baca(false));
});

export const PUT = aman(async (request) => {
  if (!aktif()) return jawab({}, 503);
  if (!(await kodeBenar(request))) return jawab({}, 401);
  const teks = await request.text();
  let isi;
  try { isi = teks.length < 1e6 && JSON.parse(teks); } catch {}
  if (!isi || !sah(isi.data) || !(isi.v === null || typeof isi.v === 'string')) return jawab({}, 400);
  try {
    // tanpa versi: hanya boleh membuat berkas pertama, tidak menimpa yang sudah ada
    const b = await put(BERKAS, JSON.stringify(isi.data), { access: 'private', contentType: 'application/json', ...(isi.v ? { ifMatch: isi.v, allowOverwrite: true } : {}) });
    return jawab({ v: versi(b.etag) });
  } catch (e) {
    if (e instanceof BlobPreconditionFailedError || (!isi.v && (await baca(false)).v)) return jawab({}, 409);
    throw e;
  }
});
