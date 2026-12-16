# Submission Checklist — BNB Privacy Hackathon, AnomaPay Track

Deadline: **15 Jan 2027, 23:59 UTC** (16 Jan 2027, 06:59 WIB).
HackQuest requires four links: codebase, app website, X post, video pitch.

## Done

- [x] Website statis siap deploy: `index.html` + `assets/sdk.bundle.js`
      (tanpa build step; bundle SDK sudah ter-commit).
- [x] Integrasi SDK asli: generate keyring + Pay Address lokal di browser
      (`@anomaorg/anoma-app-sdk` v2.0.1), terverifikasi via Node + sandbox
      mirip browser (alamat 184 karakter, `isValidPayAddress` = true).
- [x] Simulator deposit → transfer privat → withdraw, dilabeli simulasi
      secara jujur di UI.
- [x] README codebase bahasa Inggris untuk juri.
- [x] Naskah video pitch 2 menit (`docs/video-pitch-script.md`).
- [x] Draf postingan X (`docs/x-post-draft.md`).

## Still needed (butuh keputusan/aksi pengguna)

- [x] **Registrasi HackQuest** — selesai 16 Des 2026: login Google
      99toktok sebagai Degen Mon, terdaftar di BNB Privacy Hackathon
      (tombol "Start Submit"). Track AnomaPay dipilih saat submit proyek.
- [ ] **Hosting website** — deploy folder ini ke host statis (mis. GitHub
      Pages / Vercel / Netlify) untuk mendapatkan URL app website.
- [ ] **Codebase publik** — push repo ini ke GitHub (akun muse-agent-sol
      tersedia) agar ada link codebase. `node_modules/` sudah di-gitignore.
- [ ] **Video pitch** — rekam sesuai naskah, upload (YouTube/X), ambil link.
- [ ] **Postingan X** — pengguna posting dari HP memakai draf, sesudah URL
      website final; ambil link postingannya.
- [ ] Isi keempat link ke form HackQuest sebelum deadline.

## Optional strengthening

- [ ] Minta akses backend/indexer Anoma Pay ke Heliax; bila dapat, sambungkan
      transfer asli dan perbarui label demo.
- [ ] Screenshot/GIF simulator untuk README dan postingan X.
- [ ] Subtitle Inggris untuk video pitch.
