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
- [x] **Hosting website** — GitHub Pages live 16 Des 2026:
      https://muse-agent-sol.github.io/tiraipay/ (200 terverifikasi).
- [x] **Codebase publik** — https://github.com/muse-agent-sol/tiraipay
      (publik, push 16 Des 2026).
- [x] **Video pitch final** — 1m50dtk, closing card berisi URL website +
      GitHub (file lokal tiraipay-pitch-final.mp4). Tinggal upload untuk link.
- [x] **Postingan X** — terposting 16 Des 2026:
      https://x.com/andro_coiner/status/2133102592117080470
- [x] **Submission HackQuest terkirim 16 Des 2026** — "Successfully Submit
      Project", track AnomaPay, proyek
      https://www.hackquest.io/projects/TiraiPay-8Ahosl (80, Meets Entry
      Standard). Video: https://www.youtube.com/watch?v=ygs4xgb23OU.
      Edit Submission masih tersedia sampai deadline 15 Jan 2027 23:59 UTC.

## Optional strengthening

- [ ] Minta akses backend/indexer Anoma Pay ke Heliax; bila dapat, sambungkan
      transfer asli dan perbarui label demo.
- [ ] Screenshot/GIF simulator untuk README dan postingan X.
- [ ] Subtitle Inggris untuk video pitch.
