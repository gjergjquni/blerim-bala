# Blerim Bala — Avokat · faqja e internetit

Faqe statike (HTML/CSS/JS, pa build), dygjuhëshe (SQ/EN), gati për Vercel ose çdo host statik.

## Struktura

```
index.html              Faqja kryesore (hero, profili, fushat, bashkëpunimi, publikime, kontakti)
privatesia.html         Politika e privatësisë (draft, për t'u miratuar nga avokati)
assets/css/style.css    Gjithë dizajni (ngjyrat, tipografia, responsive)
assets/js/config.js     ← TË GJITHA të dhënat e klientit dhe përkthimet. Redakto vetëm këtë.
assets/js/main.js       Slider-i, gjuha, menyja, accordion, formulari
assets/img/             Portreti (PNG + WebP), favicon, imazhi për Open Graph
assets/fonts/           Amagro Bold (licencë komerciale) + Archivo (OFL)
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

## Tipografia dhe ngjyrat

- **Amagro Bold** (Fabio Servolo): titujt, fjalët e mëdha të hero-s, emri në footer. Ka vetëm shkronja të mëdha.
  Madhësia e fjalëve llogaritet me JS që çdo fjalë ta mbushë gjerësinë pa e prekur portretin.
  Licenca (`assets/fonts/Amagro-LICENSE.txt`) lejon përdorim personal e komercial, kërkon kredit për autorin
  (është në footer) dhe **ndalon shpërndarjen e fontit** — mbaje repo-n private.
- **Archivo** (OFL): paragrafët, menyja, butonat.

Ngjyrat: sfond navy (`#142536` dhe nuancat `#0F1D2B`, `#1B3046`, `#0B1621`), tekst i bardhë, theks blu i zbehtë `#A9C1D6`.

## Logoja

Vendos logon me sfond transparent në `assets/img/` dhe plotëso në `config.js`:

```js
brand: { logoDark: "assets/img/logo-dark.png", logoLight: "assets/img/logo-light.png" }
```

Shfaqet në header (ndërrohet automatikisht sipas sfondit), në intro dhe në footer.

## Skenat e hero-s

Portreti qëndron statik; pas tij ndërrohen 4 skena çdo 3.6 sekonda (`SITE_SCENES` në `config.js`:
fjala, nënteksti dhe nuanca e navy-t). Portreti vendoset gjithmonë poshtë fjalës së madhe, që të mos mbivendosen. Vizitori mund t'i ndalë me butonin pauzë; me *reduced motion* nuk ndërrohen vetë.

## Portreti

`assets/img/blerim-bala-portrait.png` (+ `.webp`, `-600.webp`) — me ngjyra, pa sfond, nga `blerim-bala-original-color.png` (1254×1207).
Për ta zëvendësuar me foto më cilësore, ruaj PNG-në e re me sfond transparent me të njëjtin emër
dhe rigjenero WebP-të.

## Formulari → WhatsApp

Te `config.js` → `form.whatsapp: "38344697233"`. Pas kontrollit të fushave, formulari hap WhatsApp
(`wa.me`) me kërkesën e shkruar (emri, email, telefoni, fusha, mesazhi); vizitori shtyp *Dërgo* në WhatsApp.
Për ta çaktivizuar, lëre `""` — atëherë përdoret `form.endpoint` (p.sh. Formspree) nëse është vendosur.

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
- Logoja me sfond transparent
- Miratimi i tekstit të politikës së privatësisë

## Kërkon integrim me backend

- **Formulari i kontaktit**: vendos `form.endpoint` (p.sh. Formspree ose një funksion serverless në Vercel).
  Pa endpoint, formulari e validon kërkesën dhe i thotë vizitorit qartë se ajo **nuk** është dërguar.
- **Harta**: iframe i Google Maps, sapo të konfirmohet adresa.

## Vizitka

`vizitka/index.html`: vizitka interaktive (kthehet me klik, anon sipas miut), me kod QR për https://www.blerimbala.org/ lart djathtas në anën e përparme.

- `vizitka/blerim-bala-vizitka.pdf`: madhësia standarde EU/UK **85 × 55 mm**, dy faqe (para, mbrapa). Butoni *Shtyp / PDF* jep të njëjtën madhësi.
- `vizitka/blerim-bala-vizitka-bleed-3mm.pdf`: e njëjta kartë 91 × 61 mm, me 3 mm bleed në çdo skaj, për shtypshkronjat që e kërkojnë. Pas prerjes del 85 × 55 mm.

- **Për shtypshkronjën (100% vektor):** të dy PDF-të e vizitkës nuk kanë asnjë font e asnjë imazh brenda. Teksti është në curves dhe logoja BB është vektor (`vizitka/bb-logo.svg`, e gjurmuar nga `assets/img/logo-original.png`). Hapen saktë në CorelDRAW, Illustrator dhe në çdo RIP.
- `vizitka/vizitka-para-bleed-3mm.eps`, `vizitka/vizitka-mbrapa-bleed-3mm.eps`: të njëjtat anë si EPS vektor, për shtypshkronjat që i duan veç e veç.
- `vizitka/pamja-para.png`, `vizitka/pamja-mbrapa.png`: pamje 300 dpi e të dy anëve, për ta dërguar me WhatsApp ose email.

Kodet QR veç e veç: `vizitka/qr-blerimbala.svg` (vektor, për shtyp), `qr-blerimbala.png` (navy) dhe `qr-blerimbala-bardhezi.png` (bardh e zi).

Në anën e pasme, djathtas, është Zonja e Drejtësisë si gravurë vektoriale (`vizitka/drejtesia.svg`), e nxjerrë nga figura e artë e klientit.

**Variante të anës së pasme** (figura e zbehtë në sfond në vend të §): `vizitka/?wm=bb` (monogrami BB) dhe `vizitka/?wm=peshore` (peshorja). Skedarët e shtypit (vektor, pa fonte) janë në `vizitka/varianti-bb/` dhe `vizitka/varianti-peshore/`; faqja e parë është e njëjtë.

## Emblema (vula e rrumbullakët)

`emblema/`: vula e avokatit, **ar mbi të zezë** si logoja origjinale e klientit, por e vizatuar e pastër: kolonat e gjykatës me Zonjën e Drejtësisë (peshore dhe shpatë) në mes, dafina, monogrami BB poshtë, "LL.M. Blerim Bala".

- `emblema-me-kontakte.svg / .png / .pdf`: me dy telefonat dhe emailin, për rrjete sociale, ngjitëse (sticker) ose vulë.
- `emblema.svg / .png / .pdf`: pa kontakte ("Avokat · Prishtinë · Kosovë"), si logo.
- `*-navy.*`: të njëjtat në navy, në stilin e vizitkës.
- PNG: 2000 × 2000 px, sfond transparent. PDF: 100 × 100 mm, imazh 4000 × 4000 px (rreth 1000 dpi), për shtyp.
- Për ta ndryshuar: redakto `emblema/burimi/gjenero.py` (ngjyrat te `THEMES`, figura e Drejtësisë te `justitia.py`) dhe ekzekuto `python3 emblema/burimi/gjenero.py`. Ky skript krijon vetëm SVG-të; PNG dhe PDF duhen eksportuar sërish prej tyre.
- SVG-të marrin fontet nga `assets/fonts/` dhe monogramin nga `emblema/bb-ari.png` / `bb-krem.png`; përdori brenda repo-s ose përdor PNG/PDF jashtë saj.

## Posteri ar mbi të zezë

`poster/`: Zonja e Drejtësisë me ndërtesën e gjykatës, nga imazhi i klientit, me tekst të ri në një ngjyrë ari të vetme (pa shkëlqim): emri, "Avokat" (i madh), telefonat, emaili, www.blerimbala.org, monogrami BB, Prishtinë · Kosovë.

- `blerim-bala-avokat.png` / `.jpg`: 2000 × 2000 px, për Instagram, Facebook dhe WhatsApp.
- `blerim-bala-avokat-story.png` / `.jpg`: 1080 × 1920 px, për Instagram/Facebook story (burimi: `story.html`). Teksti qëndron jashtë 250 px sipër dhe poshtë, ku aplikacioni vendos butonat e vet.
- `drejtesia-ari.png`: vetëm figura dhe ndërtesa, me sfond transparent.
- `index.html`: burimi; për ndryshime në tekst redakto këtë dhe bëj sërish pamjen 2000 × 2000.

## Baneri për zyrën

`banner/`: baneri i klientit në të njëjtin format (1600 × 356, raporti 4.49 : 1), me ngjyra të njëtrajtshme ari mbi të zezë dhe www.blerimbala.org.

- `final reklame.pdf`: versioni final për shtyp, në të njëjtin format (faqe 423 × 94 mm). I gjithë teksti është kthyer në vija vektoriale (curves), pa fonte brenda, që hapet saktë edhe në CorelDRAW.
- `blerim-bala-baner.png` / `.jpg`: 6400 × 1424 px (4 herë formati origjinal).
- `drejtesia-banner.png`: figura e Drejtësisë e ngjyrosur në ar, me sfond transparent.
- `index.html`: burimi; për ndryshime redakto këtë dhe bëj sërish pamjen me `deviceScaleFactor: 4`.

### PDF për shtyp: teksti në curves

Chrome e fut fontin Archivo në PDF si "Type 3", që CorelDRAW nuk e shfaq (numrat dhe emaili mungojnë). Prandaj PDF-të për shtyp (`banner/final reklame.pdf`, `vizitka/*.pdf`) kalohen nga Ghostscript, që i kthen të gjitha shkronjat në vija dhe nuk i ngjesh imazhet:

```bash
gs -q -dNOPAUSE -dBATCH -dSAFER -sDEVICE=pdfwrite -dNoOutputFonts -dCompatibilityLevel=1.4 \
   -dAutoRotatePages=/None -dDownsampleColorImages=false -dDownsampleGrayImages=false \
   -dAutoFilterColorImages=false -dAutoFilterGrayImages=false \
   -dColorImageFilter=/FlateEncode -dGrayImageFilter=/FlateEncode \
   -sOutputFile=dalja.pdf hyrja.pdf
```

Kontrollo me `pdffonts dalja.pdf`: lista duhet të jetë bosh.
