(() => {
  'use strict';

  const root = document.documentElement;
  const email = 'melanimelani277@gmail.com';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const copy = {
    id: {
      skip:'Lewati ke konten',
      appearance:'Tampilan',
      pageBackground:'Latar',
      fontColor:'Warna teks',
      resetColours:'Atur ulang warna',
      navAbout:'Tentang',
      navSkills:'Keahlian',
      navProjects:'Proyek',
      navExperience:'Pengalaman',
      navContact:'Kontak',
      accent:'Aksen',
      darkMode:'Mode gelap',
      lightMode:'Mode terang',

      eyebrow:'PORTOFOLIO PROFESIONAL',
      heroTitle:'Halo, saya <span>Melani Nikmatul Maghfiroh</span>.',
      heroLead:'Siswa kelas XII Teknik Komputer dan Jaringan di SMKN 2 Kudus, dengan minat pada administrasi dan dukungan teknologi.',
      tagStudent:'Disiplin',
      tagResponsible:'Bertanggung jawab',
      tagFocus:'Cepat belajar',
      viewProjects:'Lihat proyek',
      downloadCV:'Unduh CV',
      printPortfolio:'Cetak portofolio',
      portraitCaption:'Siswa Teknik Komputer dan Jaringan',

      eyebrowAbout:'PROFIL',
      aboutTitle:'Tentang saya',
      aboutP1:'Saya merupakan siswa kelas XII jurusan Teknik Komputer dan Jaringan (TKJ) yang memiliki minat untuk mengembangkan kemampuan dan memperoleh pengalaman di dunia kerja. Saya mempelajari instalasi jaringan, konfigurasi perangkat jaringan, serta pemecahan masalah komputer.',
      aboutP2:'Saya pribadi yang disiplin, bertanggung jawab, mau belajar, dan mampu bekerja sama. Saya tertarik pada kesempatan Staf Administrasi dan siap mempelajari sistem kerja serta keterampilan baru.',
      quickFacts:'Ringkasan profil',
      education:'Pendidikan',
      careerInterest:'Minat karier',
      careerValue:'Staf Administrasi',
      strengths:'Kekuatan',
      strengthValue:'Disiplin, tanggung jawab, cepat belajar',

      eyebrowSkills:'KOMPETENSI',
      skillsTitle:'Keahlian',
      skillsIntro:'Keterampilan yang dipelajari selama pendidikan dan praktik.',
      skill1:'Instalasi kabel UTP',
      skill1d:'Menyusun kabel, memasang konektor RJ45 dan menguji sambungan dengan LAN tester.',
      skill2:'Crimping kabel LAN',
      skill2d:'Mengikuti urutan warna kabel dan melakukan pengujian hasil crimping.',
      skill3d:'Membuat topologi, mengatur alamat IP dan menguji konektivitas.',
      skill4d:'Mengenal konfigurasi dasar IP Address, DHCP, DNS dan NAT melalui Winbox.',
      skill5:'Pemecahan masalah komputer',
      skill5d:'Mempelajari pemeriksaan awal dan penanganan masalah komputer serta jaringan.',
      skill6:'Komunikasi & kerja sama',
      skill6d:'Berkomunikasi dengan baik, mengikuti arahan dan bekerja dalam tim.',
      levelIntermediate:'Dasar–menengah',
      levelBasic:'Dasar',
      levelDeveloping:'Terus dikembangkan',

      eyebrowProjects:'PRAKTIK TERPILIH',
      projectsTitle:'Proyek',
      projectsIntro:'Buka detail untuk melihat dokumentasi, peran dan hasil praktik.',
      projectPractical:'Praktik jaringan',
      projectSimulation:'Simulasi',
      project1:'Pembuatan kabel jaringan LAN',
      project1Short:'Pembuatan dan pengujian kabel LAN untuk menghubungkan perangkat.',
      project1Role:'Menyiapkan kabel, menyusun warna sesuai standar praktik, memasang konektor RJ45 dan menguji kabel.',
      project1Result:'Kabel jaringan selesai dibuat dan diuji menggunakan LAN tester.',
      project2:'Simulasi jaringan komputer',
      project2Short:'Perancangan topologi dan pengujian koneksi secara virtual.',
      project2Role:'Menyusun topologi, menghubungkan perangkat, mengatur alamat IP dan menguji koneksi.',
      project2Result:'Simulasi topologi jaringan dibuat dan konektivitas antarperangkat diuji.',
      project3:'Konfigurasi MikroTik',
      project3Short:'Konfigurasi dasar router menggunakan Winbox.',
      project3Role:'Mempelajari konfigurasi IP Address, DHCP Server, DNS dan NAT melalui Winbox.',
      project3Result:'Menyelesaikan latihan konfigurasi dasar router dan memahami alur koneksi jaringan.',
      viewDetails:'Lihat detail & foto',
      roleHeading:'Peran saya',
      resultHeading:'Hasil',
      topologyTitle:'Ilustrasi topologi jaringan',
      diagramNote:'Ilustrasi konsep, bukan tangkapan layar konfigurasi asli.',

      eyebrowExperience:'PERJALANAN',
      experienceTitle:'Pendidikan & pengalaman',
      educationDate:'Saat ini',
      educationDesc:'Pendidikan Teknik Komputer dan Jaringan.',
      internshipTitle:'Praktik Kerja Lapangan — Percetakan Dita Kurnia',
      internshipDesc:'Pengalaman praktik kerja untuk mengenal lingkungan profesional dan tanggung jawab kerja.',
      organisationTitle:'Kegiatan organisasi — PMI',
      organisationDesc:'Pengalaman berorganisasi dan berpartisipasi dalam kegiatan bersama.',

      eyebrowHR:'INFORMASI UNTUK REKRUTER',
      hrTitle:'Ringkasan Informasi',
      hrIntro:'Informasi singkat untuk membantu peninjauan profil dan dokumen.',
      targetRole:'Posisi yang diminati',
      targetRoleValue:'Staf Administrasi',
      educationStatus:'Status pendidikan',
      educationStatusValue:'Siswa kelas XII — SMKN 2 Kudus',
      cvHeading:'Dokumen CV',
      cvDesc:'CV tersedia untuk ditinjau atau diunduh.',
      openCV:'Buka CV (PDF) ↗',
      contactHeading:'Kontak langsung',
      contactDesc:'Hubungi saya melalui email.',
      copyEmail:'Salin email',

      eyebrowContact:'TERHUBUNG',
      contactTitle:'Mari terhubung',
      contactIntro:'Terima kasih telah melihat portofolio saya. Saya terbuka untuk belajar dan memperoleh pengalaman baru.',
      footerNote:'Portofolio pribadi · Dibuat dengan HTML, CSS & JavaScript',
      copied:'Alamat email berhasil disalin.',
      copyFailed:'Tidak dapat menyalin otomatis. email: '
    },

    en: {
      skip:'Skip to content',
      appearance:'Appearance',
      pageBackground:'Background',
      fontColor:'Text colour',
      resetColours:'Reset colours',
      navAbout:'About',
      navSkills:'Skills',
      navProjects:'Projects',
      navExperience:'Experience',
      navContact:'Contact',
      accent:'Accent',
      darkMode:'Dark mode',
      lightMode:'Light mode',

      eyebrow:'PROFESSIONAL PORTFOLIO',
      heroTitle:'Hello, I’m <span>Melani Nikmatul Maghfiroh</span>.',
      heroLead:'A Year 12 Computer and Network Engineering student at SMKN 2 Kudus, interested in administration and technology support.',
      tagStudent:'Disciplined',
      tagResponsible:'Responsible',
      tagFocus:'Quick learner',
      viewProjects:'View projects',
      downloadCV:'Download CV',
      printPortfolio:'Print portfolio',
      portraitCaption:'Computer and Network Engineering student',

      eyebrowAbout:'PROFILE',
      aboutTitle:'About me',
      aboutP1:'I am a Year 12 Computer and Network Engineering student with an interest in developing my abilities and gaining workplace experience. My studies cover network installation, network device configuration and basic computer troubleshooting.',
      aboutP2:'I am disciplined, responsible, willing to learn and able to work as part of a team. I am interested in Administrative Assistant opportunities and keen to learn new workplace systems and skills.',
      quickFacts:'Profile at a glance',
      education:'Education',
      careerInterest:'Career interest',
      careerValue:'Administrative Assistant',
      strengths:'Strengths',
      strengthValue:'Discipline, responsibility and willingness to learn',

      eyebrowSkills:'COMPETENCIES',
      skillsTitle:'Skills',
      skillsIntro:'Skills developed through study and practical learning.',
      skill1:'UTP cable installation',
      skill1d:'Preparing cables, fitting RJ45 connectors and testing connections with a LAN tester.',
      skill2:'LAN cable crimping',
      skill2d:'Following the correct wire sequence and testing completed cable crimps.',
      skill3d:'Building network topologies, assigning IP addresses and testing connectivity.',
      skill4d:'Familiarity with basic IP address, DHCP, DNS and NAT configuration using Winbox.',
      skill5:'Computer troubleshooting',
      skill5d:'Learning initial checks and basic approaches to computer and network issues.',
      skill6:'Communication & teamwork',
      skill6d:'Communicating clearly, following instructions and contributing to a team.',
      levelIntermediate:'Basic to intermediate',
      levelBasic:'Basic',
      levelDeveloping:'Developing',

      eyebrowProjects:'SELECTED PRACTICAL WORK',
      projectsTitle:'Projects',
      projectsIntro:'Open each project to view its documentation, my role and the outcome.',
      projectPractical:'Networking practical',
      projectSimulation:'Simulation',
      project1:'Building a LAN network cable',
      project1Short:'Making and testing a LAN cable to connect devices.',
      project1Role:'Preparing the cable, arranging the wires in the required sequence, fitting the RJ45 connector and testing the cable.',
      project1Result:'The network cable was assembled and tested using a LAN tester.',
      project2:'Computer network simulation',
      project2Short:'Designing a network topology and testing connections virtually.',
      project2Role:'Creating the topology, connecting devices, assigning IP addresses and testing connectivity.',
      project2Result:'A network topology simulation was created and device connectivity was tested.',
      project3:'MikroTik configuration',
      project3Short:'Basic router configuration using Winbox.',
      project3Role:'Learning to configure IP addresses, DHCP Server, DNS and NAT through Winbox.',
      project3Result:'Completed basic router configuration exercises and developed an understanding of network connectivity.',
      viewDetails:'View details & photos',
      roleHeading:'My role',
      resultHeading:'Outcome',
      topologyTitle:'Network topology illustration',
      diagramNote:'Conceptual illustration, not a screenshot of the original configuration.',

      eyebrowExperience:'JOURNEY',
      experienceTitle:'Education & experience',
      educationDate:'Present',
      educationDesc:'Studying Computer and Network Engineering.',
      internshipTitle:'Work placement — Dita Kurnia Printing',
      internshipDesc:'Work placement experience to become familiar with a professional environment and workplace responsibilities.',
      organisationTitle:'Organisation activities — PMI',
      organisationDesc:'Experience taking part in organisational and group activities.',

      eyebrowHR:'INFORMATION FOR RECRUITERS',
      hrTitle:'Information Summary',
      hrIntro:'A concise overview to support the review of my profile and documents.',
      targetRole:'Role of interest',
      targetRoleValue:'Administrative Assistant',
      educationStatus:'Education status',
      educationStatusValue:'Year 12 student — SMKN 2 Kudus',
      cvHeading:'CV document',
      cvDesc:'My CV is available to view or download.',
      openCV:'View CV (PDF) ↗',
      contactHeading:'Direct contact',
      contactDesc:'Contact me by email.',
      copyEmail:'Copy email address',

      eyebrowContact:'GET IN TOUCH',
      contactTitle:'Let’s connect',
      contactIntro:'Thank you for viewing my portfolio. I am keen to learn and gain further experience.',
      footerNote:'Personal portfolio · Built with HTML, CSS & JavaScript',
      copied:'Email address copied.',
      copyFailed:'Could not copy automatically. Email: '
    }
  };

  let language = localStorage.getItem('portfolio-language') || 'id';

  function translate(lang) {
    language = lang;
    root.lang = lang === 'en' ? 'en-GB' : 'id';

    document.title = lang === 'en'
      ? 'Melani Nikmatul Maghfiroh | Portfolio'
      : 'Melani Nikmatul Maghfiroh | Portofolio';

    $$('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (copy[lang][key]) el.innerHTML = copy[lang][key];
    });

    $('#languageToggle').textContent = lang === 'id' ? 'EN' : 'ID';
    $('#languageToggle').setAttribute(
      'aria-label',
      lang === 'id' ? 'Switch to British English' : 'Ganti ke Bahasa Indonesia'
    );

    localStorage.setItem('portfolio-language', lang);
  }

  $('#languageToggle').addEventListener('click', () => {
    translate(language === 'id' ? 'en' : 'id');
  });

  translate(language);

  // Pengaturan warna tampilan.
  const picker = $('#accentPicker');
  const backgroundPicker = $('#backgroundPicker');
  const textPicker = $('#textPicker');

  const defaultColours = {
    accent: '#789a91',
    lightBg: '#f7f8f6',
    lightText: '#293631',
    darkBg: '#171d1a',
    darkText: '#e9eee9'
  };

  function validHex(value) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
  }

  function setAccent(hex, save = true) {
    if (!validHex(hex)) return;

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    root.style.setProperty('--accent', hex);
    root.style.setProperty('--accent-rgb', `${r}, ${g}, ${b}`);
    picker.value = hex;

    if (save) localStorage.setItem('portfolio-accent', hex);
  }

  function setCustomColour(variable, pickerElement, hex, storageKey) {
    if (!validHex(hex)) return;

    root.style.setProperty(variable, hex);
    pickerElement.value = hex;
    localStorage.setItem(storageKey, hex);
  }

  const savedAccent = localStorage.getItem('portfolio-accent');
  const savedBackground = localStorage.getItem('portfolio-background');
  const savedText = localStorage.getItem('portfolio-text');

  setAccent(validHex(savedAccent) ? savedAccent : defaultColours.accent, false);

  const modeButton = $('#themeToggle');

  function setMode(mode, save = true) {
    root.dataset.mode = mode;

    const dark = mode === 'dark';

    modeButton.setAttribute('aria-pressed', String(dark));
    $('#themeIcon').textContent = dark ? '☀' : '☾';

    const label = copy[language][dark ? 'lightMode' : 'darkMode'];
    modeButton.querySelector('[data-i18n]').textContent = label;

    if (save) localStorage.setItem('portfolio-mode', mode);

    if (!localStorage.getItem('portfolio-background')) {
      backgroundPicker.value = dark ? defaultColours.darkBg : defaultColours.lightBg;
    }

    if (!localStorage.getItem('portfolio-text')) {
      textPicker.value = dark ? defaultColours.darkText : defaultColours.lightText;
    }
  }

  const initialMode = localStorage.getItem('portfolio-mode') || 'light';
  setMode(initialMode, false);

  if (validHex(savedBackground)) {
    setCustomColour('--user-bg', backgroundPicker, savedBackground, 'portfolio-background');
  } else {
    backgroundPicker.value = initialMode === 'dark' ? defaultColours.darkBg : defaultColours.lightBg;
  }

  if (validHex(savedText)) {
    setCustomColour('--user-text', textPicker, savedText, 'portfolio-text');
  } else {
    textPicker.value = initialMode === 'dark' ? defaultColours.darkText : defaultColours.lightText;
  }

  picker.addEventListener('input', e => setAccent(e.target.value));

  backgroundPicker.addEventListener('input', e => {
    setCustomColour('--user-bg', backgroundPicker, e.target.value, 'portfolio-background');
  });

  textPicker.addEventListener('input', e => {
    setCustomColour('--user-text', textPicker, e.target.value, 'portfolio-text');
  });

  modeButton.addEventListener('click', () => {
    setMode(root.dataset.mode === 'dark' ? 'light' : 'dark');
  });

  $('#resetColours').addEventListener('click', () => {
    localStorage.removeItem('portfolio-accent');
    localStorage.removeItem('portfolio-background');
    localStorage.removeItem('portfolio-text');

    root.style.removeProperty('--user-bg');
    root.style.removeProperty('--user-text');

    setAccent(defaultColours.accent);

    backgroundPicker.value = root.dataset.mode === 'dark'
      ? defaultColours.darkBg
      : defaultColours.lightBg;

    textPicker.value = root.dataset.mode === 'dark'
      ? defaultColours.darkText
      : defaultColours.lightText;
  });

  // Navigasi mobile.
  const menu = $('#menuToggle');
  const nav = $('#mainNav');

  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });

  // Tombol untuk HR/rekruter.
  $('#printButton').addEventListener('click', () => window.print());

  $('#copyEmail').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast(copy[language].copied);
    } catch {
      showToast(copy[language].copyFailed + email);
    }
  });

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  $('#year').textContent = new Date().getFullYear();

  // Indikator progres membaca dan tombol kembali ke atas.
  const progress = $('#readingProgress');
  const backToTop = $('#backToTop');

  function updateScrollUI() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI);

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  updateScrollUI();
})();