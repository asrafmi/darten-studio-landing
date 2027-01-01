# Darten landing

Landing page studio Darten. Next.js (App Router), TypeScript, Tailwind CSS v4, Three.js.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run format:check
npm run typecheck
npm run build
```

Butuh Node.js 20.9 atau lebih baru. Untuk `npm run lint` (ESLint 10) butuh 20.19, 22.13, atau 24 ke atas.

Aturan penulisan kode ada di [docs/coding-conventions.md](docs/coding-conventions.md).

## Struktur

| Lokasi | Isi |
|---|---|
| `lib/content/` | Teks per bahasa (`id.ts`, `en.ts`), tautan, nomor WhatsApp, dan data proyek |
| `components/` | Satu komponen per bagian halaman |
| `lib/art/` | Animasi canvas dan pita kaca 3D |
| `public/images/` | Foto dan sampul proyek |

Animasi dipasang lewat atribut `data-c`, `data-sweep`, `data-scrub`, `data-led`, `data-panel`, dan `data-poster`,
lalu digerakkan oleh `ArtEngine`.

## Deploy ke Vercel

Push ke GitHub, lalu import repo di vercel.com. Tidak perlu environment variable.

## Sebelum rilis

- [ ] Tautan "Lihat Proyek" SWIFT HRIS bisa diakses publik
- [ ] Domain `dartenstudio.com` sudah dimiliki dan diarahkan ke Vercel
- [ ] Testimoni sudah disetujui sesuai kata-kata pemberinya
