/* ==========================================================================
   SITE CONFIGURATION: Blerim Bala, Avokat
   --------------------------------------------------------------------------
   Every piece of client information lives here. Edit this file only.

   RULE: leave a value as "" (empty) until the client has CONFIRMED it.
   Empty values are never invented: they are hidden on the public site and,
   while `previewMode` is true, shown as a discreet "pending" note so the
   client can see what is still missing.
   ========================================================================== */

window.SITE_CONFIG = {
  /* true  = presentation/preview build: shows "pending" notes for missing data
     false = public build: hides anything that has not been confirmed       */
  previewMode: true,

  defaultLanguage: "sq",

  /* Logo files (transparent PNG or SVG). Leave "" to show the wordmark only.
     logoDark  = navy version for light backgrounds
     logoLight = ivory version for dark backgrounds                      */
  brand: {
    logoDark: "assets/img/logo-dark.png",
    logoLight: "assets/img/logo-light.png"
  },

  person: {
    name: "Blerim Bala",
    city: "Prishtinë",
    country: "Kosovë",
    // Confirmed by the client.
    address: {
      sq: "Rruga Qamil Hoxha, Hyrja nr. 5, Kati i dytë, nr. 5, Prishtinë",
      en: "Qamil Hoxha Street, Entrance no. 5, Second floor, no. 5, Prishtina"
    },
    // Same address, split for the card shown on the map
    addressCard: {
      sq: { street: "Rruga Qamil Hoxha", detail: "Hyrja nr. 5 · Kati i dytë · Nr. 5", city: "Prishtinë" },
      en: { street: "Qamil Hoxha Street", detail: "Entrance 5 · Second floor · No. 5", city: "Prishtina" }
    },
    // Landmark shown under the address
    addressNote: {
      sq: "Në ndërtesën ku ndodhet Inspektorati Qendror i Punës",
      en: "In the building of the Central Labour Inspectorate"
    },
    licenseNumber: "" // e.g. number in the Kosovo Bar Association register
  },

  contact: {
    // Confirmed by the client. display = how it is shown, href = how it is dialled
    phones: [
      { display: "+383 45 743 743", href: "+38345743743" },
      { display: "+383 46 100 500", href: "+38346100500" }
    ],
    email: "avokatblerimbala@gmail.com",
    hours: { sq: "E hënë – e shtunë, 09:00 – 18:00", en: "Monday – Saturday, 09:00 – 18:00" }, // e.g. "E hënë – e premte, 09:00 – 17:00"
    // Google Maps "Embed a map" iframe src: add once the address is verified
    // Exact pin: when the coordinates of the office are known, put them in
    // mapLat / mapLng and the embedded map centres on that point.
    mapLat: "42.661597",
    mapLng: "21.162911",
    // Fallback while the coordinates are missing: street search.
    mapEmbedUrl: "https://www.google.com/maps?q=Rruga+Qamil+Hoxha+5,+Prishtin%C3%AB,+Kosovo&t=p&z=17&output=embed",
    // The client's own Google Maps link (exact location of the office).
    mapLinkUrl: "https://maps.app.goo.gl/SVSrJnusdA424hBd6"
  },

  /* Contact form. No backend is connected yet.
     Add a form endpoint (e.g. Formspree, Basin, or a Vercel serverless
     function) to enable real submissions. Until then the form validates
     but honestly tells the visitor it is not yet connected. */
  form: {
    endpoint: "", // e.g. "https://formspree.io/f/xxxxxxx"
    /* WhatsApp number (international format, digits only). When set, the
       form opens WhatsApp with the request already written; the visitor
       presses Send there. Leave "" to switch this off. */
    whatsapp: "38346100500"
  },

  /* Profile facts. Leave empty until confirmed. Each value is { sq, en }. */
  profile: {
    education:      { sq: "", en: "" },
    experience:     { sq: "", en: "" },
    qualifications: { sq: "", en: "" },
    languages:      { sq: "", en: "" },
    memberships:    { sq: "", en: "" }
  },

  /* DEMO practice areas: NOT verified. Replace before publication.
     Set `verified: true` once the attorney has confirmed the list. */
  practiceAreasVerified: true, // confirmed by the client
  practiceAreas: [
    { sq: { t: "E drejta civile", d: "Këshillim dhe përfaqësim në kontestet civile, detyrimet dhe kërkesat për dëmshpërblim, me qasje të qartë që në takimin e parë." },
      en: { t: "Civil law", d: "Advice and representation in civil disputes, obligations and damage claims, with a clear approach from the very first meeting." } },
    { sq: { t: "E drejta penale", d: "Mbrojtje në të gjitha fazat e procedurës penale, duke ruajtur të drejtat dhe konfidencialitetin e klientit." },
      en: { t: "Criminal law", d: "Defence at every stage of criminal proceedings, protecting the client's rights and confidentiality." } },
    { sq: { t: "E drejta familjare", d: "Çështje të shkurorëzimit, kujdestarisë dhe ndarjes së pasurisë, të trajtuara me maturi dhe ndjeshmëri." },
      en: { t: "Family law", d: "Divorce, custody and division of assets, handled with discretion and care." } },
    { sq: { t: "E drejta e punës", d: "Kontrata pune, largime nga puna dhe kontestet ndërmjet punëdhënësve dhe punëmarrësve." },
      en: { t: "Employment law", d: "Employment contracts, dismissals and disputes between employers and employees." } },
    { sq: { t: "E drejta tregtare", d: "Mbështetje ligjore për bizneset: themelimi, marrëveshjet tregtare dhe kontestet ndërmjet palëve." },
      en: { t: "Commercial law", d: "Legal support for businesses: incorporation, commercial agreements and disputes between parties." } },
    { sq: { t: "E drejta administrative", d: "Procedura para organeve publike, ankesa dhe kontestet administrative." },
      en: { t: "Administrative law", d: "Proceedings before public authorities, appeals and administrative disputes." } },
    { sq: { t: "Çështjet pronësore", d: "Pronësia, regjistrimi i paluajtshmërive dhe kontestet pronësore, përfshirë klientët nga diaspora." },
      en: { t: "Property matters", d: "Ownership, real-estate registration and property disputes, including for clients in the diaspora." } },
    { sq: { t: "Përpilimi i kontratave", d: "Hartimi dhe shqyrtimi i kontratave, me gjuhë të saktë dhe mbrojtje të qartë të interesave tuaja." },
      en: { t: "Contract drafting", d: "Drafting and reviewing contracts in precise language that clearly protects your interests." } }
  ],

  /* DEMO process steps: pending confirmation by the attorney. */
  processVerified: true, // confirmed by the client
  process: [
    { sq: { t: "Konsulta fillestare", d: "Takim i parë për të dëgjuar çështjen tuaj dhe për të sqaruar mundësitë." },
      en: { t: "Initial consultation", d: "A first meeting to hear your matter and clarify the options." } },
    { sq: { t: "Shqyrtimi i çështjes", d: "Analizë e kujdesshme e dokumenteve, fakteve dhe bazës ligjore." },
      en: { t: "Case review", d: "A careful analysis of the documents, the facts and the legal basis." } },
    { sq: { t: "Përcaktimi i strategjisë", d: "Plan i qartë veprimi, me hapa, afate dhe pritshmëri realiste." },
      en: { t: "Defining the strategy", d: "A clear plan of action, with steps, timelines and realistic expectations." } },
    { sq: { t: "Përfaqësimi ligjor", d: "Përfaqësim i përkushtuar para gjykatave dhe institucioneve." },
      en: { t: "Legal representation", d: "Committed representation before courts and institutions." } }
  ],

  /* Publications: add ONLY real articles. Empty list = section hidden on
     the public build. Example:
     { date: "2027-02-01", url: "...", sq: { t: "...", d: "..." }, en: { t: "...", d: "..." } } */
  publications: [],

  links: {
    privacy: "privatesia.html"
  }
};

/* ==========================================================================
   HERO SCENES: change every few seconds behind the static portrait.
   `theme` picks the colour scene (see style.css: .theme-*)
   ========================================================================== */
window.SITE_SCENES = [
  { theme: "platinum", sq: { w: "Këshillim",        c: "Këshillim ligjor i qartë, që në takimin e parë." },
                        en: { w: "Advice",           c: "Clear legal advice, from the very first meeting." } },
  { theme: "navy",     sq: { w: "Mbrojtje",         c: "Mbrojtje e të drejtave tuaja, në çdo fazë." },
                        en: { w: "Defence",          c: "Protecting your rights, at every stage." } },
  { theme: "ivory",    sq: { w: "Përfaqësim",       c: "Përfaqësim i përkushtuar para gjykatave dhe institucioneve." },
                        en: { w: "Counsel",          c: "Committed representation before courts and institutions." } },
  { theme: "charcoal", sq: { w: "Konfidencialitet", c: "Çdo çështje trajtohet në konfidencialitet të plotë." },
                        en: { w: "Discretion",       c: "Every matter is handled in full confidentiality." } }
];

/* ==========================================================================
   INTERFACE TRANSLATIONS (SQ / EN)
   ========================================================================== */
window.SITE_I18N = {
  sq: {
    "credit.font": "Tipografia: Amagro nga Fabio Servolo",
    "meta.title": "Blerim Bala | Avokat në Prishtinë",
    "meta.description": "Blerim Bala, avokat në Prishtinë. Këshillim dhe përfaqësim ligjor me përkushtim, profesionalizëm dhe konfidencialitet.",
    "skip": "Kalo te përmbajtja",
    "brand.role": "Avokat",
    "nav.home": "Kryefaqja",
    "nav.profile": "Profili",
    "nav.practice": "Fushat",
    "nav.practiceLong": "Fushat e praktikës",
    "nav.publications": "Publikime",
    "nav.location": "Lokacioni",
    "map.label": "Zyra",
    "map.directions": "Merr udhëzimet",
    "mode.toLight": "Kalo në pamjen e ndritshme",
    "mode.toDark": "Kalo në pamjen e errët",
    "nav.contact": "Kontakti",
    "location.kicker": "Lokacioni",
    "location.title": "Ku të<br><em>na gjeni</em>",
    "nav.menu": "Menyja",
    "nav.close": "Mbyll",
    "nav.consult": "Cakto konsultë",
    "loc": "Prishtinë, Kosovë",
    "hero.kicker": "Avokat",
    "hero.h1a": "Këshillim dhe",
    "hero.h1b": "përfaqësim ligjor",
    "hero.lead": "Ju ofroj këshillim dhe përfaqësim ligjor, me përkushtim, profesionalizëm dhe respekt për konfidencialitetin e çdo çështjeje.",
    "hero.cta1": "Cakto një konsultë",
    "hero.cta2": "Njihu me avokatin",
    "hero.pause": "Ndalo ndërrimin e pamjeve",
    "hero.play": "Vazhdo ndërrimin e pamjeve",
    "hero.next": "Pamja e radhës",
    "hero.office": "Zyra pranë sheshit qendror",
    "ticker": "Konsultë fillestare|Prishtinë, Kosovë|Konfidencialitet|Shqip / English|Pranë sheshit qendror|Individë, familje, biznese",
    "profile.kicker": "Profili",
    "profile.side": "Blerim Bala, Avokat",
    "profile.manifesto": "Çdo çështje fillon me *dëgjim.* Vazhdon me strategji të qartë. Përfundon me *përfaqësim* të përkushtuar, në konfidencialitet të plotë.",
    "profile.lead": "Blerim Bala është avokat me zyrë në Prishtinë, pranë sheshit qendror të qytetit.",
    "profile.body": "Qëllimi është që klienti ta kuptojë qartë situatën e vet, mundësitë që ka dhe hapat që ndiqen, me komunikim të drejtpërdrejtë dhe të sinqertë.",
    "profile.values": "Parimet",
    "profile.v1": "Konfidencialitet",
    "profile.v2": "Qartësi",
    "profile.v3": "Përkushtim personal",
    "profile.facts": "Të dhëna",
    "profile.education": "Arsimimi",
    "profile.experience": "Përvoja",
    "profile.qualifications": "Kualifikimet",
    "profile.languages": "Gjuhët",
    "profile.memberships": "Anëtarësimet",
    "profile.license": "Licenca",
    "band": "Blerim Bala · Avokat · Prishtinë ·",
    "practice.kicker": "Fushat e praktikës",
    "practice.title": "Ku mund t'ju<br><em>ndihmoj</em>",
    "practice.intro": "Përfaqësim i kujdesshëm për individë, familje dhe biznese, në gjuhën shqipe dhe angleze.",
    "practice.demo": "Fushat e praktikës janë paraprake dhe do të konfirmohen nga avokati.",
    "process.kicker": "Bashkëpunimi",
    "process.title": "Nga takimi i parë<br><em>deri te zgjidhja</em>",
    "process.demo": "Hapat janë propozim dhe presin konfirmimin e avokatit.",
    "cta.kicker": "Konsultë",
    "cta.title": "Keni një<br><em>çështje?</em>",
    "cta.text": "Na tregoni shkurt për çfarë bëhet fjalë. Ju kontaktojmë për ta caktuar takimin.",
    "pub.kicker": "Publikime",
    "pub.title": "Shkrime dhe<br><em>njoftime</em>",
    "pub.empty": "Shkrimet dhe njoftimet e para do të publikohen këtu së shpejti.",
    "pub.read": "Lexo",
    "contact.kicker": "Kontakti",
    "contact.title": "Cakto një<br><em>konsultë</em>",
    "contact.intro": "Na shkruani shkurt për natyrën e çështjes. Do t'ju kontaktojmë për të caktuar një takim.",
    "contact.office": "Zyra",
    "contact.officeLine": "Pranë sheshit qendror, Prishtinë",
    "contact.phone": "Telefoni",
    "contact.email": "Email",
    "contact.hours": "Orari",
    "contact.mapPending": "Harta do të shtohet pasi të konfirmohet adresa e saktë.",
    "contact.openMap": "Hap në Google Maps",
    "form.name": "Emri dhe mbiemri",
    "form.email": "Email",
    "form.phone": "Numri i telefonit",
    "form.area": "Fusha e interesimit",
    "form.areaPick": "Zgjidhni një fushë",
    "form.areaOther": "Tjetër",
    "form.message": "Mesazhi",
    "form.warning": "Ju lutemi mos dërgoni detaje të ndjeshme të çështjes përmes këtij formulari. Ato diskutohen në konsultë.",
    "form.privacy": "Të dhënat tuaja përdoren vetëm për t'ju kthyer përgjigje dhe nuk u jepen palëve të treta.",
    "form.privacyLink": "Politika e privatësisë",
    "form.consent": "Pajtohem që të dhënat e mia të përdoren për t'u kontaktuar.",
    "form.submit": "Dërgo kërkesën",
    "form.submitWa": "Dërgo në WhatsApp",
    "form.waOpened": "U hap WhatsApp me kërkesën tuaj të shkruar. Shtypni \"Dërgo\" në WhatsApp që mesazhi të arrijë te avokati.",
    "form.waTitle": "Kërkesë për konsultë (nga faqja e internetit)",
    "form.waName": "Emri",
    "form.waEmail": "Email",
    "form.waPhone": "Telefoni",
    "form.waArea": "Fusha",
    "form.waMessage": "Mesazhi",
    "form.sending": "Duke dërguar…",
    "form.ok": "Faleminderit. Kërkesa juaj u dërgua. Do t'ju kontaktojmë së shpejti.",
    "form.fail": "Kërkesa nuk u dërgua. Ju lutemi provoni përsëri ose na telefononi.",
    "form.notConnected": "Formulari ende nuk është lidhur me sistemin e pranimit të mesazheve, prandaj kërkesa juaj NUK është dërguar. Ju lutemi kontaktoni zyrën drejtpërdrejt.",
    "form.required": "Kjo fushë është e detyrueshme.",
    "form.invalidEmail": "Shkruani një adresë email të vlefshme.",
    "form.needConsent": "Ju lutemi konfirmoni pëlqimin.",
    "pending": "Në pritje të konfirmimit",
    "footer.tagline": "Këshillim dhe përfaqësim ligjor në Prishtinë.",
    "footer.nav": "Navigimi",
    "footer.contact": "Kontakti",
    "footer.lang": "Gjuha",
    "footer.privacy": "Politika e privatësisë",
    "footer.notice": "Informacioni në këtë faqe është i karakterit të përgjithshëm dhe nuk përbën këshillë ligjore. Marrëdhënia avokat–klient krijohet vetëm me marrëveshje të veçantë.",
    "footer.rights": "Të gjitha të drejtat e rezervuara.",
    "footer.top": "Kthehu lart"
  },
  en: {
    "credit.font": "Typeface: Amagro by Fabio Servolo",
    "meta.title": "Blerim Bala | Attorney at Law in Prishtina",
    "meta.description": "Blerim Bala, attorney at law in Prishtina, Kosovo. Legal advice and representation with commitment, professionalism and confidentiality.",
    "skip": "Skip to content",
    "brand.role": "Attorney at Law",
    "nav.home": "Home",
    "nav.profile": "Profile",
    "nav.practice": "Practice",
    "nav.practiceLong": "Practice areas",
    "nav.publications": "Publications",
    "nav.location": "Location",
    "map.label": "The office",
    "map.directions": "Get directions",
    "mode.toLight": "Switch to light mode",
    "mode.toDark": "Switch to dark mode",
    "nav.contact": "Contact",
    "location.kicker": "Location",
    "location.title": "Where to<br><em>find us</em>",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.consult": "Book a consultation",
    "loc": "Prishtina, Kosovo",
    "hero.kicker": "Attorney at Law",
    "hero.h1a": "Legal advice and",
    "hero.h1b": "representation",
    "hero.lead": "I provide legal advice and representation with commitment, professionalism and respect for the confidentiality of every matter.",
    "hero.cta1": "Book a consultation",
    "hero.cta2": "Meet the attorney",
    "hero.pause": "Pause the changing scenes",
    "hero.play": "Resume the changing scenes",
    "hero.next": "Next scene",
    "hero.office": "Office near the main square",
    "ticker": "Initial consultation|Prishtina, Kosovo|Confidentiality|Albanian / English|Near the main square|Individuals, families, businesses",
    "profile.kicker": "Profile",
    "profile.side": "Blerim Bala, Attorney at Law",
    "profile.manifesto": "Every matter begins with *listening.* It continues with a clear strategy. It ends with committed *representation*, in full confidentiality.",
    "profile.lead": "Blerim Bala is an attorney at law with an office in Prishtina, near the city's main square.",
    "profile.body": "The aim is for each client to clearly understand their situation, their options and the steps ahead, through direct, honest communication.",
    "profile.values": "Principles",
    "profile.v1": "Confidentiality",
    "profile.v2": "Clarity",
    "profile.v3": "Personal commitment",
    "profile.facts": "Facts",
    "profile.education": "Education",
    "profile.experience": "Experience",
    "profile.qualifications": "Qualifications",
    "profile.languages": "Languages",
    "profile.memberships": "Memberships",
    "profile.license": "Licence",
    "band": "Blerim Bala · Attorney at Law · Prishtina ·",
    "practice.kicker": "Practice areas",
    "practice.title": "How I can<br><em>help you</em>",
    "practice.intro": "Careful representation for individuals, families and businesses, in Albanian and English.",
    "practice.demo": "Practice areas are provisional and will be confirmed by the attorney.",
    "process.kicker": "How we work",
    "process.title": "From the first meeting<br><em>to a resolution</em>",
    "process.demo": "These steps are a proposal pending the attorney's confirmation.",
    "cta.kicker": "Consultation",
    "cta.title": "Do you have<br><em>a matter?</em>",
    "cta.text": "Tell us briefly what it concerns. We will contact you to arrange a meeting.",
    "pub.kicker": "Publications",
    "pub.title": "Articles and<br><em>announcements</em>",
    "pub.empty": "The first articles and announcements will be published here soon.",
    "pub.read": "Read",
    "contact.kicker": "Contact",
    "contact.title": "Book a<br><em>consultation</em>",
    "contact.intro": "Write briefly about the nature of your matter. We will contact you to arrange a meeting.",
    "contact.office": "Office",
    "contact.officeLine": "Near the main square, Prishtina",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Hours",
    "contact.mapPending": "The map will be added once the exact address is confirmed.",
    "contact.openMap": "Open in Google Maps",
    "form.name": "Full name",
    "form.email": "Email",
    "form.phone": "Phone number",
    "form.area": "Area of interest",
    "form.areaPick": "Choose an area",
    "form.areaOther": "Other",
    "form.message": "Message",
    "form.warning": "Please do not send sensitive details of your matter through this form. They are discussed during the consultation.",
    "form.privacy": "Your data is used only to reply to you and is never shared with third parties.",
    "form.privacyLink": "Privacy policy",
    "form.consent": "I agree that my data may be used to contact me.",
    "form.submit": "Send request",
    "form.submitWa": "Send via WhatsApp",
    "form.waOpened": "WhatsApp has opened with your request written out. Press \"Send\" in WhatsApp so the message reaches the attorney.",
    "form.waTitle": "Consultation request (from the website)",
    "form.waName": "Name",
    "form.waEmail": "Email",
    "form.waPhone": "Phone",
    "form.waArea": "Area",
    "form.waMessage": "Message",
    "form.sending": "Sending…",
    "form.ok": "Thank you. Your request has been sent. We will contact you shortly.",
    "form.fail": "Your request could not be sent. Please try again or call us.",
    "form.notConnected": "This form is not yet connected to a message system, so your request has NOT been sent. Please contact the office directly.",
    "form.required": "This field is required.",
    "form.invalidEmail": "Please enter a valid email address.",
    "form.needConsent": "Please confirm your consent.",
    "pending": "Pending confirmation",
    "footer.tagline": "Legal advice and representation in Prishtina.",
    "footer.nav": "Navigation",
    "footer.contact": "Contact",
    "footer.lang": "Language",
    "footer.privacy": "Privacy policy",
    "footer.notice": "The information on this website is general in nature and does not constitute legal advice. An attorney–client relationship is formed only by separate agreement.",
    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top"
  }
};
