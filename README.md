# VR AIM LAB

Simulator latihan kemampuan membidik (Aim Trainer) lintas perangkat berbasis **A-Frame**, **Three.js**, dan **WebXR** dengan dukungan **Meta Quest Controller**, **Bluetooth Controller**, **Smartphone VR Box (Cardboard-style stereoscopic)**, dan **Mode Desktop**.

---

## Struktur Proyek

```
vrproject/
├── .vscode/
│   ├── settings.json            # Konfigurasi HTTPS Live Server
│   ├── localhost.pem            # Sertifikat SSL lokal
│   ├── localhost-key.pem        # Private key SSL lokal
│   └── README JSON CONFIG.txt   # Panduan penyesuaian path sertifikat
└── vrprojectshooter/
    ├── index.html
    ├── style.css
    ├── script.js
    ├── README.md
    ├── models/                  # Aset 3D (.glb, .obj, .fbx)
    └── js/
        ├── core/
        │   ├── audio-manager.js
        │   ├── game-manager.js
        │   ├── input-manager.js
        │   ├── music-manager.js
        │   ├── scene-manager.js
        │   └── settings-manager.js
        ├── gameplay/
        │   ├── game-mode-manager.js
        │   ├── rank-system.js
        │   ├── scoring-system.js
        │   ├── shooting-system.js
        │   ├── target-manager.js
        │   └── weapon-manager.js
        ├── maps/
        │   ├── classic-map.js
        │   ├── military-map.js
        │   └── cyberpunk-map.js
        ├── ui/
        │   ├── hud-manager.js
        │   ├── menu-manager.js
        │   ├── results-manager.js
        │   └── weapon-ui.js
        └── vr/
            ├── cardboard-manager.js
            ├── controller-manager.js
            └── vr-manager.js
```

---

## 1. Menjalankan Proyek dengan VS Code Live Server

1. Buka folder `vrproject` di **Visual Studio Code**.
2. Pastikan ekstensi **Live Server** (Ritwick Dey) terpasang.
3. Periksa file `.vscode/settings.json` agar `cert` dan `key` mengarah ke path lokasi `localhost.pem` dan `localhost-key.pem` di komputer Anda:
   ```json
   {
     "liveServer.settings.https": {
       "enable": true,
       "cert": "D:\\Downloads\\vrproject\\.vscode\\localhost.pem",
       "key": "D:\\Downloads\\vrproject\\.vscode\\localhost-key.pem",
       "passphrase": ""
     }
   }
   ```
   > **Mengapa HTTPS wajib?** Browser modern (Google Chrome Android, Meta Quest Browser, Safari iOS) mewajibkan koneksi HTTPS (secure context) agar **WebXR**, **DeviceOrientation (Gyroscope)**, dan **Fullscreen** dapat berfungsi saat diakses lewat jaringan Wi-Fi.
4. Klik kanan `vrprojectshooter/index.html` → pilih **Open with Live Server** (atau klik tombol **Go Live** di status bar kanan bawah VS Code).

---

## 2. Menghubungkan Smartphone ke Server Laptop (Wi-Fi)

1. Pastikan laptop dan smartphone terhubung pada **jaringan Wi-Fi yang sama**.
2. Cari alamat IP lokal laptop:
   - Windows: buka Command Prompt / PowerShell, jalankan `ipconfig`, cari **IPv4 Address** (contoh: `192.168.1.15`).
3. Jangan gunakan `localhost` di smartphone (karena `localhost` pada HP mengarah ke HP itu sendiri).
4. Buka **Google Chrome** di smartphone dan akses:
   ```
   https://192.168.1.15:5500/vrprojectshooter/
   ```
   *(Ganti `192.168.1.15` sesuai IP laptop Anda, dan port `5500` sesuai port Live Server).*
5. Jika muncul peringatan sertifikat self-signed (*Your connection is not private*), klik **Advanced** → **Proceed to 192.168.x.x (unsafe)** agar sensor dan WebXR aktif.

---

## 3. Panduan Mode & Perangkat

### A. Meta Quest Controller (WebXR)
1. Buka URL server melalui **Meta Quest Browser**.
2. Klik **ENTER VR (AUTO / QUEST)** pada menu utama.
3. **Kontrol:**
   - **Right Controller (atau Left pada Left-Handed Mode):** Mengarahkan senjata + laser sight.
   - **Trigger:** Menembak (tahan untuk Full-Auto pada Assault Rifle / SMG).
   - **Grip:** Berinteraksi dengan rak **3D Weapon Showcase** atau tombol menu.
   - **Left Thumbstick:** Bergerak di area tembak.
   - **Right Thumbstick:** Snap turn kiri/kanan.
   - **Tombol A:** Ganti senjata berikutnya.
   - **Tombol B:** Reload.
   - **Tombol X:** Recenter posisi & arah pandangan.
   - **Tombol Y / Menu:** Pause / buka VR Terminal Menu.

### B. Smartphone VR Box (Cardboard Stereoscopic Mode)
1. Buka game di **Google Chrome Android** (atau Safari iOS).
2. Klik **VR BOX (CARDBOARD STEREO)** pada menu utama (atau pilih **Cardboard Stereoscopic** di Settings → VR Mode).
3. Izinkan akses **Motion & Orientation Sensors** jika diminta browser, lalu masukkan smartphone ke headset VR Box dalam posisi landscape.
4. Mode ini menampilkan **render stereoskopik split-screen kiri/kanan**, **distorsi lensa opsional** (dapat diatur di Settings), **gyroscope + accelerometer head tracking**, dan **3D HUD** yang terlihat seragam di kedua mata.
5. **Input di VR Box:**
   - Jika memakai **Bluetooth Controller**, gunakan tombol controller seperti biasa.
   - Jika tidak ada controller, gunakan tombol virtual di layar (**SHOOT**, **RELOAD**, **WEAPON**, **MENU**, **RECENTER**, **EXIT VR**) atau sentuh layar untuk menembak.

### C. Bluetooth Controller (Gamepad API)
1. Pasangkan controller Bluetooth ke laptop atau smartphone terlebih dahulu.
2. **Mapping Default:**
   - **R2 / Trigger Kanan:** Menembak
   - **Left Stick:** Bergerak
   - **Right Stick:** Menggerakkan kamera (mode non-VR/Cardboard)
   - **A / Cross:** Interaksi
   - **B / Circle:** Reload
   - **Y / Triangle:** Ganti Senjata
   - **Start / Menu:** Pause
3. Anda dapat mengubah mapping tombol kapan saja di **Settings → Bluetooth Gamepad Button Mapping**.

### D. Mode Desktop (Fallback & Pengujian)
- **WASD / Arrow Keys:** Bergerak (`Shift` untuk sprint)
- **Mouse:** Mengarahkan kamera (klik area game untuk Pointer Lock)
- **Left Click / Space:** Menembak
- **Right Click / V:** Scope / Iron Sight (ADS)
- **R:** Reload
- **1 – 4:** Pilih senjata langsung (Pistol, Assault Rifle, SMG, Sniper Rifle)
- **B / Tab:** Buka Popup Menu Senjata
- **E:** Interaksi dengan objek 3D (Weapon Showcase)
- **ESC:** Pause / Resume

---

## 4. Fitur Gameplay, Senjata Prosedural & Musik Web Audio

- **4 Kategori Senjata Blok Prosedural:** *Arc Pulse P9 (Pistol, eff. 30m / max 100m)*, *Vanguard AR-47 (Assault Rifle, eff. 60m / max 200m)*, *Vector-X9 SMG (SMG, eff. 25m / max 80m)*, dan *Longshot XR-50 (Sniper Rifle, eff. 150m / max 500m)*. Seluruh model dibangun mandiri dengan primitive geometry Three.js dan animasi hierarki komponen (idle, recoil, reload drop, switch, dan 3D Showcase).
- **Sistem Jarak Tembak & Raycast Terkalibrasi:** Memisahkan *Visual Range* (650m), *Shooting Range* (`maxRange` per senjata), dan *Effective Range* (`effectiveRange` dengan falloff jarak), disertai pilihan jarak spawn dekat-menengah yang nyaman (*Dynamic*, *Close 3–5m*, *Medium 5–8m*, *Long 8–12m*, *Extended 12–16m*) dan pemisahan layer tabrakan target vs dinding/cover lingkungan.
- **Sistem Musik Prosedural Sine-Wave (`MusicManager`):** Sequencer berbasis `AudioContext.currentTime` menggunakan instrumen **Sine Wave** tunggal dengan konversi notasi equal-temperament, envelope ADSR, compressor normalizer, crossfade halus, pause ducking, dan 5 komposisi orisinal (*Main Menu*, *Classic Training*, *Military Training*, *Cyberpunk*, *High Intensity*).
- **5 Mode Latihan & 3 Map (320m Sightline):** *Flick*, *Tracking*, *Reflex*, *Precision*, dan *Survival* pada map *Classic Shooting Range*, *Military Training Facility*, dan *Cyberpunk City*.
- **Sistem Rank (`D` – `SSS`):** Dihitung dari kombinasi skor, jumlah hit, akurasi, waktu reaksi rata-rata, dan tingkat kesulitan.
- **Statistik & Pengaturan:** Disimpan otomatis di `LocalStorage` browser.

---

## 5. Catatan Kompatibilitas & Keterbatasan Browser

- **WebXR `immersive-vr`:** Tidak semua browser smartphone Android mendukung sesi WebXR `immersive-vr` tanpa layanan Google Play Services for AR/VR. Karena itu, game menyediakan mode **Cardboard Stereoscopic (`CardboardManager`)** yang berjalan di browser Android standar menggunakan `THREE.StereoCamera` + `DeviceOrientationEvent`.
- **iOS Safari:** Memerlukan HTTPS dan klik tombol pengguna eksplisit untuk `DeviceOrientationEvent.requestPermission()`; mode WebXR native tidak didukung iOS Safari sehingga mode `Auto` akan otomatis memakai Cardboard Stereoscopic.
- **Audio Autoplay:** Browser memblokir Web Audio API sebelum interaksi pengguna pertama; audio otomatis aktif saat tombol **PLAY**, **ENTER VR**, atau klik pertama dilakukan.
- **Model 3D Berukuran Besar:** Folder `models/` tetap menyimpan aset original (`ShootingRange.glb`, `warehouse_fbx.fbx`, `FuturisticSMG.glb`, dll.), sementara arena default dibangun ringan dengan Three.js agar stabil pada smartphone kelas menengah, dan model senjata `.glb` dimuat asinkron pada kualitas **Medium/High**.
