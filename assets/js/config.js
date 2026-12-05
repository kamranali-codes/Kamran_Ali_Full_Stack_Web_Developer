/* ==========================================================
   EDIT YOUR CONTENT HERE. Leave a URL as "" to hide its link.
   ========================================================== */
window.SITE_CONFIG = {
  name: "Kamran Ali",
  initials: "KA",
  title: "Full Stack Web Developer",
  experienceYears: "3+ years",
  location: "Multan, Punjab, Pakistan",
  workPreference: "On-site in Multan and remote opportunities",
  phone: "+92 347 2212277",
  email: "kamranali.contact@gmail.com",
  whatsapp: "https://wa.me/923472212277",
  resumeUrl: "assets/files/Kamran_Ali_Full_Stack_Developer_CV.pdf",
  photo: "", // e.g. "assets/images/kamran.jpg". Leave empty to show the KA avatar.
  headline: "Full Stack Web Developer specializing in Laravel, PHP, React.js, MySQL and REST API development.",
  social: { github: "", linkedin: "", portfolio: "" },
  about: [
    "I am a Full Stack Web Developer with 3+ years of professional experience building scalable web applications, RESTful APIs, custom admin dashboards and business management systems. My primary expertise includes Laravel, PHP, MySQL and React.js.",
    "I also work on database optimization, authentication, authorization and third-party API integrations. I focus on writing maintainable code and delivering practical solutions to real business problems."
  ],
  skills: [
    { group: "Backend", icon: "bi-hdd-stack", items: ["PHP", "Laravel", "RESTful APIs", "Authentication", "Authorization"] },
    { group: "Frontend", icon: "bi-window-sidebar", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Responsive Design"] },
    { group: "Database", icon: "bi-database", items: ["MySQL", "Database Design", "Query Optimization"] },
    { group: "Development", icon: "bi-bug", items: ["Unit Testing", "Debugging", "Cross-browser Compatibility", "Third-party API Integration"] },
    { group: "Tools", icon: "bi-tools", items: ["Claude Code", "Postman", "VS Code"] }
  ],
  experience: [{
    company: "Developers Point (Pvt) Ltd, Multan",
    role: "Full Stack Developer",
    period: "August 2023 – October 2026",
    points: [
      "Designed and developed scalable web applications, custom admin dashboards and business management systems using Laravel and React.js.",
      "Built and maintained RESTful APIs and integrated third-party services.",
      "Designed, managed and optimized MySQL databases and queries.",
      "Implemented secure authentication and role-based authorization.",
      "Created responsive interfaces using HTML5, CSS3, JavaScript and Bootstrap.",
      "Performed debugging, troubleshooting and application maintenance.",
      "Collaborated with teams to understand requirements and deliver projects."
    ]
  }],
  education: [
    { title: "FSc Pre-Engineering", place: "Government Graduate College of Science, Multan", period: "October 2022", icon: "bi-mortarboard" },
    { title: "Web Development Training", place: "Developers Point (Pvt) Ltd", period: "HTML, CSS, JavaScript, Bootstrap, PHP OOP and Figma basics", icon: "bi-journal-code" }
  ],
  /* tags: only add technologies you have verified for that project.
     thumbnails: loaded from each live site. To host them yourself, save the image into assets/images/
     and change "image". fit "contain" is used for logos, "cover" for photos/screenshots. */
  projects: [
    {
      id: "developers-point", title: "Developers Point",
      type: "Digital agency website",
      summary: "Corporate website for a Multan digital agency, presenting web development, SEO, digital marketing, graphic design and managed IT services with portfolio, service pages and contact options.",
      overview: "The company website of Developers Point, a full-stack digital agency based in Multan. It presents the agency's services, portfolio, blog and contact channels in one place.",
      focus: ["Service pages for web development, SEO, digital marketing, graphic design and managed IT", "Portfolio of client projects", "Blog and contact options including WhatsApp and phone"],
      tags: [],
      image: "https://developerspoint.net/storage/settings/01M3PGD7RA6R9NA5H474486NSD.png", fit: "contain", bg: "#ffffff",
      alt: "Developers Point logo",
      liveUrl: "https://developerspoint.net/", githubUrl: ""
    },
    {
      id: "super-yacht", title: "Superyacht Technology",
      type: "B2B directory platform",
      summary: "B2B platform for the superyacht industry with a supplier directory, product categories, company listings, a project specification tool and an industry news section.",
      overview: "A B2B platform where yacht professionals find technology suppliers by category and yacht type, build a product specification for a project, and read industry news. My work centred on the Laravel backend, database management and company management.",
      focus: ["Supplier directory with category and yacht-type search", "Company listings and company logins", "Project tool for building product specifications", "News publishing and story submission", "Laravel backend and database management"],
      tags: ["Laravel"],
      image: "https://developerspoint.net/storage/projects/01M59SDQ9D62231SY0327KW0AA.png", fit: "cover", bg: "#0d1a2b",
      /* used automatically, in order, only if the image above fails to load */
      fallbacks: [
        { src: "https://superyachttechnology.com/uploads/site/1789780819.png", fit: "contain", bg: "#ffffff" },
        { src: "https://superyachttechnology.com/images/SYTN-Logo-dark.png", fit: "contain", bg: "#ffffff" }
      ],
      alt: "Superyacht Technology Platform website",
      liveUrl: "https://superyachttechnology.com/", githubUrl: ""
    },
    {
      id: "rnrls", title: "RNR Luxury Services",
      type: "Chauffeur booking website",
      summary: "Chauffeur and black car booking website for New York, New Jersey and Texas, with online ride booking, vehicle fleet and service pages, and Google Maps location features.",
      overview: "A chauffeur and black car service website where customers book hourly or one-way rides, browse the vehicle fleet and read service pages. Google Maps markers are driven by latitude and longitude data managed through the backend and database.",
      focus: ["Online ride booking, by the hour or one way", "Fleet, service and city pages", "Google Maps integration with markers from backend latitude and longitude data"],
      tags: ["Google Maps API"],
      image: "https://d2l84hvvuafys0.cloudfront.net/homepage/rnrls-luxury-cheuffers.jpg", fit: "cover", bg: "#0d1a2b",
      alt: "RNR Luxury Services chauffeurs and black cars",
      liveUrl: "https://rnrls.com/", githubUrl: ""
    },
    {
      id: "digitallo", title: "Digitallo",
      type: "Online tools platform",
      summary: "Free online platform of calculators, unit converters, web and code tools, and math and electronics references, searchable by category and usable without sign-up.",
      overview: "A free tools website covering calculators, converters, general utilities, web design and code helpers, electricity and mathematics references, with search across all categories.",
      focus: ["Calculators and unit converters", "Utilities such as password, QR code and PDF tools", "Web design, code, electricity and mathematics references", "Site-wide search and category browsing"],
      tags: [],
      image: "https://digitallo.co/storage/media/2026/09/digitallo-logo-e1745853070989-lq5k5b.png", fit: "contain", bg: "#ffffff",
      alt: "Digitallo logo",
      liveUrl: "https://digitallo.co/", githubUrl: ""
    }
  ],
  services: [
    { icon: "bi-boxes", title: "Custom Laravel Web Applications", text: "Web applications built around how your business works." },
    { icon: "bi-server", title: "Backend Development", text: "Structured, maintainable server-side code in PHP." },
    { icon: "bi-diagram-3", title: "REST API Development", text: "Clear, secure APIs for web and mobile clients." },
    { icon: "bi-window-stack", title: "React Frontend Development", text: "Responsive interfaces built with React.js." },
    { icon: "bi-speedometer2", title: "Admin Dashboards", text: "Custom dashboards with role-based access." },
    { icon: "bi-database-gear", title: "MySQL Database Design", text: "Schemas and queries designed for clarity and speed." },
    { icon: "bi-plug", title: "Third-party API Integration", text: "Connect payment, maps and other external services." },
    { icon: "bi-wrench-adjustable", title: "Bug Fixing and Maintenance", text: "Debugging, troubleshooting and ongoing upkeep." }
  ],
  why: [
    { icon: "bi-layers", title: "Laravel and React in one hand", text: "I build both the backend and the interface, so features ship end to end." },
    { icon: "bi-code-slash", title: "Maintainable code", text: "I write code that other developers can read and extend." },
    { icon: "bi-shield-lock", title: "Secure by design", text: "Authentication and role-based authorization are part of every build." },
    { icon: "bi-database-check", title: "Database aware", text: "I design and optimize MySQL databases and queries." },
    { icon: "bi-people", title: "Team collaboration", text: "I work with teams to understand requirements before building." },
    { icon: "bi-geo-alt", title: "Flexible working", text: "Available on-site in Multan and for remote opportunities." }
  ]
};
