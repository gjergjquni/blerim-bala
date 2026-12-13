# Blerim Bala — Avokat · faqja e internetit

Faqe statike (HTML/CSS/JS, pa build), dygjuhëshe (SQ/EN), gati për Vercel ose çdo host statik.

## Struktura

```
index.html              Faqja kryesore (hero, profili, fushat, bashkëpunimi, publikime, kontakti)
privatesia.html         Politika e privatësisë (draft, për t'u miratuar nga avokati)
assets/css/style.css    Gjithë dizajni (ngjyrat, tipografia, responsive)
assets/css/amagro.css   @font-face për Amagro Bold (aktivizohet manualisht, shih më poshtë)
assets/js/config.js     ← TË GJITHA të dhënat e klientit dhe përkthimet. Redakto vetëm këtë.
assets/js/main.js       Slider-i, gjuha, menyja, accordion, formulari
assets/img/             Portreti (PNG + WebP), favicon, imazhi për Open Graph
assets/fonts/           Manrope (OFL), fonti rezervë
```

## Nisja lokale

```bash
python3 -m http.server 8080
```

Hape http://localhost:8080

## Publikimi në Vercel

1. Importo repo-n në vercel.com → *Add New Project*.
2. Framework preset: **Other**. Build command: bosh. Output directory: `.`
3. Deploy.

## Fonti Amagro Bold

Fonti nuk është i përfshirë (kërkon skedarin me licencë). Për ta aktivizuar:

1. Vendos `Amagro-Bold.woff2` (ose `.otf` / `.ttf`) në `assets/fonts/`.
2. Hiq komentin nga rreshti `<link rel="stylesheet" href="assets/css/amagro.css">` në `index.html` dhe `privatesia.html`.

Amagro përdoret kudo në faqe. Deri atëherë shfaqet Manrope.
Nëse Amagro është i instaluar në kompjuterin e vizitorit, ai përdoret automatikisht.

## Portreti

`assets/img/blerim-bala-portrait.png` (+ `.webp`, `-600.webp`) — bardh e zi, pa sfond, nga origjinali `blerim-bala-original.png` (1254×1254).
Për ta zëvendësuar me foto më cilësore, ruaj PNG-në e re me sfond transparent me të njëjtin emër
dhe rigjenero WebP-të.

## `previewMode`

Në `config.js`, `previewMode: true` shfaq shënime diskrete "Në pritje të konfirmimit" për të dhënat që mungojnë.
Para publikimit vendose `false`: çdo gjë e pakonfirmuar fshihet.

## Informacione që duhen nga klienti

- Adresa e saktë dhe lokacioni në Google Maps (`contact.mapEmbedUrl`)
- Numri i telefonit dhe emaili profesional
- Orari i punës
- Biografia, arsimimi, përvoja, kualifikimet, gjuhët, anëtarësimet
- Numri i licencës së avokatit
- Konfirmimi i fushave të praktikës (aktualisht demo) dhe i hapave të bashkëpunimit
- Publikimet (nëse ka)
- Fotografi me rezolucion të lartë
- Skedari i fontit Amagro Bold me licencë
- Miratimi i tekstit të politikës së privatësisë

## Kërkon integrim me backend

- **Formulari i kontaktit**: vendos `form.endpoint` (p.sh. Formspree ose një funksion serverless në Vercel).
  Pa endpoint, formulari e validon kërkesën dhe i thotë vizitorit qartë se ajo **nuk** është dërguar.
- **Harta**: iframe i Google Maps, sapo të konfirmohet adresa.
