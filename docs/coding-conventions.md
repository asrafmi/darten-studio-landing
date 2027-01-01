# Coding Conventions

Panduan menulis kode di Darten landing (Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Three.js).

Kalau aturan di sini bertabrakan dengan dokumentasi Next.js di `node_modules/next/dist/docs/`, ikuti dokumentasi itu lalu perbarui file ini.

## 1. Sebelum commit

```bash
npm run lint          # ESLint, wajib tanpa error dan warning
npm run typecheck
npm run build
npm run format:check  # Prettier
```

Perbaikan otomatis: `npm run lint:fix` dan `npm run format`.

Format kode (kutip tunggal, titik koma, lebar 120) diatur Prettier. Jangan diperdebatkan di review.

## 2. Prinsip umum

### KISS (Keep It Simple)

- Pilih solusi paling sederhana yang memenuhi kebutuhan sekarang.
- Utamakan fitur bawaan HTML dan CSS sebelum JavaScript. Contoh: FAQ memakai `<details>`, bukan state React.
- Tambah dependency hanya kalau menulis sendiri jelas lebih mahal atau lebih berisiko.

### DRY (Don't Repeat Yourself)

- Satu pengetahuan punya satu sumber. Nomor WhatsApp, tautan, dan data proyek hanya ditulis di `lib/content/shared.ts`.
- Pola UI yang berulang dijadikan komponen (`PillButton`, `SectionHeading`).
- Jangan terburu-buru. Kode yang mirip belum tentu sama maknanya. Abstraksikan setelah pola muncul sekitar tiga kali (*rule of three*).

### YAGNI (You Aren't Gonna Need It)

- Jangan menulis prop, opsi, atau lapisan abstraksi untuk kebutuhan yang belum ada.
- Hapus kode mati, jangan dikomentari. Riwayat disimpan di Git.

### Keterbacaan

- Satu fungsi atau komponen mengerjakan satu hal.
- *Early return* lebih baik daripada `if` bersarang.
- Angka atau string yang maknanya tidak jelas diberi nama (`WHATSAPP_NUMBER`).
- Komentar menjelaskan **kenapa**, bukan **apa**. Contoh yang baik ada di `lib/content/shared.ts`: kenapa URL Hemdal diakhiri titik.
- `TODO` menyebut apa yang harus dilakukan.

## 3. Struktur dan penamaan

| Lokasi | Isi |
|---|---|
| `app/` | Route, layout, metadata, CSS global |
| `components/` | Komponen UI, satu per file |
| `lib/content/` | Konten per bahasa (`id.ts`, `en.ts`) dan data bersama (`shared.ts`) |
| `lib/i18n.ts` | Daftar bahasa dan path-nya |
| `lib/art/` | Logika canvas dan Three.js, tanpa React |
| `public/images/` | Gambar |

| Jenis | Format | Contoh |
|---|---|---|
| File komponen | `PascalCase.tsx` | `ProjectCard.tsx` |
| File non-komponen | `kebab-case.ts` atau satu kata | `metadata.ts` |
| Komponen, type | `PascalCase` | `ProjectCard`, `Project` |
| Variabel, fungsi | `camelCase` | `navLinks` |
| Konstanta tingkat modul | `UPPER_SNAKE_CASE` | `VARIANTS` |
| Boolean | Terbaca sebagai keadaan atau pertanyaan | `open`, `external`, `isReady` |

Nama di kode memakai bahasa Inggris. Teks untuk pengguna dan komentar memakai bahasa Indonesia.

Impor lintas folder memakai alias `@/`, impor sefolder memakai `./`.

## Multi bahasa

- Indonesia (default) ada di `/`, Inggris US di `/en`. Masing-masing punya root layout di route group `app/(id)` dan `app/(en)`.
- Teks untuk pengguna tidak ditulis langsung di komponen. Tambahkan ke tipe `Content`, lalu isi di `id.ts` dan `en.ts`.
- Komponen menerima prop `locale`. Client Component hanya menerima potongan teks yang dipakainya, supaya kamus tidak ikut ke browser.

## 4. TypeScript

- `strict` tetap aktif.
- Hindari `any`. Pakai `unknown` lalu persempit.
- Hindari `as` dan `!` kalau bisa diganti pengecekan.
- Impor yang hanya tipe ditulis `import type`.
- Biarkan TypeScript menyimpulkan tipe lokal. Tulis tipe untuk props dan data yang diekspor.
- Pilihan terbatas memakai union (`'contain' | 'cover' | 'framed'`), bukan `string`.

## 5. React

- Function component dengan **named export**. `export default` hanya untuk file khusus Next.js (`page.tsx`, `layout.tsx`, dan sejenisnya) serta file config.
- Jangan simpan di state apa yang bisa dihitung dari props atau state lain.
- `useEffect` hanya untuk sinkronisasi dengan sistem luar (DOM, event, canvas). Setiap listener, observer, timer, dan `requestAnimationFrame` harus dibersihkan di *cleanup*. Lihat `SiteHeader` dan `ArtStage`.
- `key` pada list memakai nilai yang unik dan stabil, bukan index.

## 6. Next.js

### Server dan Client Component

- Default-nya Server Component. Tambahkan `'use client'` hanya kalau butuh state, effect, event handler, atau API browser.
- Letakkan `'use client'` serendah mungkin di pohon komponen. Saat ini hanya `ArtStage` dan `SiteHeader`.
- Server Component bisa diteruskan sebagai `children` ke Client Component dan tetap dirender di server, seperti isi `<ArtStage>`.
- Props dari server ke client harus bisa diserialisasi.

### Gambar, font, tautan

- Gambar memakai `next/image` dengan `width`, `height`, `alt`, dan `sizes` yang sesuai layout.
- Untuk memuat gambar lebih awal pakai `preload`. Prop `priority` sudah deprecated di Next 16.
- `<img>` biasa hanya dengan alasan jelas, disertai komentar `eslint-disable` dan alasannya (contoh: poster cadangan di `Hero`).
- Font di-host sendiri lewat `@fontsource-variable`.
- Navigasi antar route memakai `next/link`. Anchor di halaman yang sama dan tautan luar memakai `<a>`.
- Tautan yang membuka tab baru memakai `rel="noopener noreferrer"` (`PillButton external` sudah menanganinya) dan memberi tahu pengguna lewat label.

### Metadata

Judul, deskripsi, dan Open Graph didefinisikan lewat `export const metadata`, bukan tag `<head>` manual.

### Kalau menambah route atau backend

Belum ada di project ini, tapi berlaku begitu ditambahkan:

- Ambil data di Server Component. Jalankan request yang tidak saling bergantung secara paralel (`Promise.all`).
- `params`, `searchParams`, `cookies()`, dan `headers()` wajib di-`await`.
- Sediakan `loading.tsx`, `error.tsx`, dan `not-found.tsx` sesuai kebutuhan.
- `middleware.ts` sudah diganti `proxy.ts` di Next 16.
- Server Action dan Route Handler adalah endpoint publik: validasi input serta cek autentikasi dan otorisasi di dalamnya.
- Hanya variabel berawalan `NEXT_PUBLIC_` yang sampai ke browser. Jangan taruh rahasia di sana, dan jangan commit file `.env`.

## 7. Styling (Tailwind CSS v4)

- Utility class langsung di JSX. CSS di `app/globals.css` hanya untuk yang sulit ditulis sebagai utility (pseudo-element, transisi berantai, pola titik).
- Warna dan font memakai token di `@theme` (`bg-ink`, `text-coral`, `font-display`). Warna yang dipakai lebih dari sekali dijadikan token.
- **Preflight Tailwind sengaja tidak diimpor.** Margin bawaan browser masih berlaku (tulis `m-0` bila perlu) dan border butuh `border-solid`.
- Breakpoint utama `desk` (≥ 861px) dan `max-desk` (≤ 860px).
- Ukuran yang mengikuti lebar layar memakai `clamp()`.
- Jangan merakit nama class dari potongan string (`bg-${color}`). Tulis class utuh dan pilih lewat objek, seperti `VARIANTS` di `PillButton`.
- `style={{}}` hanya untuk nilai dinamis dari data.

## 8. Animasi dan performa

- Komponen hanya menandai elemen dengan atribut `data-c`, `data-sweep`, `data-scrub`, `data-led`, `data-panel`, atau `data-poster`. Logikanya di `lib/art/`.
- Library berat dimuat dengan `import()` dinamis, seperti `three`.
- Jangan `setState` di tiap frame atau event scroll.
- Hentikan loop saat tidak ada yang perlu digambar, dan lepaskan resource di `destroy()`.
- Sediakan fallback kalau WebGL tidak tersedia.
- Hormati `prefers-reduced-motion`.

## 9. Aksesibilitas

- Elemen semantik: `<button>` untuk aksi, `<a>` untuk navigasi, serta `<main>`, `<section>`, `<nav>`, `<article>`.
- Satu `<h1>` per halaman, urutan heading tidak melompat.
- `alt` menjelaskan isi gambar. Gambar dan canvas dekoratif memakai `alt=""` atau `aria-hidden="true"`.
- Semua interaksi bisa dipakai dengan keyboard, dan fokusnya terlihat.
- Area sentuh minimal 44×44px.

## 10. Git

- Satu commit untuk satu perubahan yang utuh.
- Format [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `chore:`.
- Jangan commit rahasia, `node_modules`, atau hasil build.
