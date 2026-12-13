/* ==========================================================================
   SITE CONFIGURATION — Blerim Bala, Avokat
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

  person: {
    name: "Blerim Bala",
    city: "Prishtinë",
    country: "Kosovë",
    // Confirmed by the client brief: the office is near the main city square.
    // Replace with the exact street address once confirmed.
    address: { sq: "", en: "" },
    licenseNumber: "" // e.g. number in the Kosovo Bar Association register
  },

  contact: {
    phone: "",          // display format, e.g. "+383 44 000 000"
    phoneHref: "",      // dial format, e.g. "+38344000000"
    email: "",          // professional e-mail
    hours: { sq: "", en: "" }, // e.g. "E hënë – e premte, 09:00 – 17:00"
    // Google Maps "Embed a map" iframe src — add once the address is verified
    mapEmbedUrl: "",
    mapLinkUrl: ""
  },

  /* Contact form. No backend is connected yet.
     Add a form endpoint (e.g. Formspree, Basin, or a Vercel serverless
     function) to enable real submissions. Until then the form validates
     but honestly tells the visitor it is not yet connected. */
  form: {
    endpoint: "" // e.g. "https://formspree.io/f/xxxxxxx"
  },

  /* Profile facts. Leave empty until confirmed. Each value is { sq, en }. */
  profile: {
    education:      { sq: "", en: "" },
    experience:     { sq: "", en: "" },
    qualifications: { sq: "", en: "" },
    languages:      { sq: "", en: "" },
    memberships:    { sq: "", en: "" }
  },

  /* DEMO practice areas — NOT verified. Replace before publication.
     Set `verified: true` once the attorney has confirmed the list. */
  practiceAreasVerified: false,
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

  /* DEMO process steps — pending confirmation by the attorney. */
  processVerified: false,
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

  /* Publications — add ONLY real articles. Empty list = section hidden on
     the public build. Example:
     { date: "2027-02-01", url: "...", sq: { t: "...", d: "..." }, en: { t: "...", d: "..." } } */
  publications: [],

  links: {
    privacy: "privatesia.html"
  }
};

/* ==========================================================================
   INTERFACE TRANSLATIONS (SQ / EN)
   ========================================================================== */
window.SITE_I18N = {
  sq: {
    "meta.title": "Blerim Bala — Avokat në Prishtinë",
    "meta.description": "Blerim Bala, avokat në Prishtinë. Këshillim dhe përfaqësim ligjor me përkushtim, profesionalizëm dhe konfidencialitet.",
    "skip": "Kalo te përmbajtja",
    "brand.role": "Avokat",
    "nav.home": "Kryefaqja",
    "nav.profile": "Profili",
    "nav.practice": "Fushat e praktikës",
    "nav.publications": "Publikime",
    "nav.contact": "Kontakti",
    "nav.menu": "Menyja",
    "nav.close": "Mbyll",
    "nav.consult": "Konsultë",
    "loc": "Prishtinë, Kosovë",
    "hero.s1": "Këshillim dhe<br>përfaqësim ligjor",
    "hero.s2": "Mbrojtja e të<br>drejtave tuaja",
    "hero.s3": "Pranë jush,<br>në Prishtinë",
    "hero.byline": "Blerim Bala — Avokat",
    "hero.lead": "Ju ofroj këshillim dhe përfaqësim ligjor, me përkushtim, profesionalizëm dhe respekt për konfidencialitetin e çdo çështjeje.",
    "hero.cta1": "Cakto një konsultë",
    "hero.cta2": "Njihu me avokatin",
    "hero.prev": "Titulli i mëparshëm",
    "hero.next": "Titulli i radhës",
    "hero.slide": "Titulli",
    "hero.office": "Zyra pranë sheshit qendror",
    "hero.scroll": "Lëvizni poshtë",
    "profile.kicker": "Profili",
    "profile.title": "Njihuni me<br>Blerim Balën",
    "profile.lead": "Blerim Bala është avokat me zyrë në Prishtinë, pranë sheshit qendror të qytetit.",
    "profile.body": "Çdo çështje fillon me dëgjim të kujdesshëm. Qëllimi është që klienti ta kuptojë qartë situatën e vet, mundësitë që ka dhe hapat që ndiqen — me komunikim të drejtpërdrejtë, të sinqertë dhe në konfidencialitet të plotë.",
    "profile.values": "Parimet e punës",
    "profile.v1": "Konfidencialitet",
    "profile.v2": "Qartësi",
    "profile.v3": "Përkushtim personal",
    "profile.education": "Arsimimi",
    "profile.experience": "Përvoja",
    "profile.qualifications": "Kualifikimet",
    "profile.languages": "Gjuhët",
    "profile.memberships": "Anëtarësimet",
    "profile.license": "Licenca",
    "practice.kicker": "Fushat e praktikës",
    "practice.title": "Ku mund t'ju<br>ndihmoj",
    "practice.intro": "Përfaqësim i kujdesshëm për individë, familje dhe biznese — në gjuhën shqipe dhe angleze.",
    "practice.demo": "Fushat e praktikës janë paraprake dhe do të konfirmohen nga avokati.",
    "process.kicker": "Mënyra e bashkëpunimit",
    "process.title": "Nga takimi i parë<br>deri te zgjidhja",
    "process.demo": "Hapat janë propozim dhe presin konfirmimin e avokatit.",
    "pub.kicker": "Publikime",
    "pub.title": "Shkrime dhe<br>njoftime",
    "pub.empty": "Shkrimet dhe njoftimet e para do të publikohen këtu së shpejti.",
    "pub.read": "Lexo",
    "contact.kicker": "Kontakti",
    "contact.title": "Cakto një<br>konsultë",
    "contact.intro": "Na shkruani shkurt për natyrën e çështjes. Do t'ju kontaktojmë për të caktuar një takim.",
    "contact.office": "Zyra",
    "contact.officeLine": "Pranë sheshit qendror, Prishtinë",
    "contact.phone": "Telefoni",
    "contact.email": "Email",
    "contact.hours": "Orari",
    "contact.call": "Telefononi tani",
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
    "form.sending": "Duke dërguar…",
    "form.ok": "Faleminderit. Kërkesa juaj u dërgua — do t'ju kontaktojmë së shpejti.",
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
    "meta.title": "Blerim Bala — Attorney at Law in Prishtina",
    "meta.description": "Blerim Bala, attorney at law in Prishtina, Kosovo. Legal advice and representation with commitment, professionalism and confidentiality.",
    "skip": "Skip to content",
    "brand.role": "Attorney at Law",
    "nav.home": "Home",
    "nav.profile": "Profile",
    "nav.practice": "Practice areas",
    "nav.publications": "Publications",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.consult": "Consultation",
    "loc": "Prishtina, Kosovo",
    "hero.s1": "Legal advice and<br>representation",
    "hero.s2": "Protecting<br>your rights",
    "hero.s3": "Close to you,<br>in Prishtina",
    "hero.byline": "Blerim Bala — Attorney at Law",
    "hero.lead": "I provide legal advice and representation with commitment, professionalism and respect for the confidentiality of every matter.",
    "hero.cta1": "Book a consultation",
    "hero.cta2": "Meet the attorney",
    "hero.prev": "Previous heading",
    "hero.next": "Next heading",
    "hero.slide": "Heading",
    "hero.office": "Office near the main square",
    "hero.scroll": "Scroll down",
    "profile.kicker": "Profile",
    "profile.title": "Meet<br>Blerim Bala",
    "profile.lead": "Blerim Bala is an attorney at law with an office in Prishtina, near the city's main square.",
    "profile.body": "Every matter begins with careful listening. The aim is for each client to clearly understand their situation, their options and the steps ahead — through direct, honest communication and in full confidentiality.",
    "profile.values": "Working principles",
    "profile.v1": "Confidentiality",
    "profile.v2": "Clarity",
    "profile.v3": "Personal commitment",
    "profile.education": "Education",
    "profile.experience": "Experience",
    "profile.qualifications": "Qualifications",
    "profile.languages": "Languages",
    "profile.memberships": "Memberships",
    "profile.license": "Licence",
    "practice.kicker": "Practice areas",
    "practice.title": "How I can<br>help you",
    "practice.intro": "Careful representation for individuals, families and businesses — in Albanian and English.",
    "practice.demo": "Practice areas are provisional and will be confirmed by the attorney.",
    "process.kicker": "How we work",
    "process.title": "From the first meeting<br>to a resolution",
    "process.demo": "These steps are a proposal pending the attorney's confirmation.",
    "pub.kicker": "Publications",
    "pub.title": "Articles and<br>announcements",
    "pub.empty": "The first articles and announcements will be published here soon.",
    "pub.read": "Read",
    "contact.kicker": "Contact",
    "contact.title": "Book a<br>consultation",
    "contact.intro": "Write briefly about the nature of your matter. We will contact you to arrange a meeting.",
    "contact.office": "Office",
    "contact.officeLine": "Near the main square, Prishtina",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Hours",
    "contact.call": "Call now",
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
    "form.sending": "Sending…",
    "form.ok": "Thank you. Your request has been sent — we will contact you shortly.",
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
