export const projects = {
  web: [
    {
      title: "AlignTalk AI — Workforce Wellbeing & Safety Platform",
      slug: "aligntalk-ai",
      pinned: true,
      featured: true,
      type: "AI Platform · RiverAI",
      role: "AI & Full Stack Engineer",
      liveLink: "https://aligntalk.ai/",
      description:
        "An AI-powered workforce wellbeing and safety platform built end-to-end at RiverAI. Combines agentic AI workflows, daily mood and fatigue check-ins, hazard reporting, analytics dashboards, and privacy-first data controls across web and mobile.",
      media: [
        "projects/Align/1.webp",
        "projects/Align/2.webp",
        "projects/Align/3.webp",
      ],
      tech_stack: [
        "Agentic AI",
        "Web & Mobile",
        "Analytics Dashboard",
        "Data Privacy",
      ],
      caseStudy: {
        problem:
          "Organizations in demanding operational environments need early visibility into workforce mood, fatigue, and safety hazards — without compromising employee trust or exposing sensitive personal check-in data.",
        solution:
          "Engineered core platform flows end-to-end across web and mobile, pairing quick daily mood and fatigue check-ins with hazard reporting, support resources, agentic AI workflows, and an insights dashboard protected by privacy-first data handling.",
        architecture:
          "Mobile Check-In & Hazard Reporting  →  Privacy-First Data Layer  →  Agentic AI Workflows  →  Workforce Insights Dashboard & Support Resources",
        highlights: [
          "Designed and built the agentic AI layer powering core interactive workflows across the platform.",
          "Implemented daily mood and fatigue tracking flows so operatives can log wellbeing quickly with minimal friction.",
          "Built privacy-first data handling and user privacy controls to safeguard sensitive wellbeing and check-in records.",
          "Connected operational check-ins, hazard reporting, and support resources into a unified web insights dashboard.",
        ],
      },
    },
    {
      title: "Upper West Farmers Market Booth Reservation Portal",
      slug: "upper-west-farmers-market",
      pinned: true,
      featured: true,
      type: "Client Project · USA",
      role: "Full Stack Developer",
      description:
        "A Web Portal for booth rentals at an indoor farmers market in Atlanta, USA. Vendors can browse available booths, make reservations, and complete secure payments with real-time availability, automated confirmations, an organizer admin dashboard, and end-to-end Stripe webhook handling.",
      media: [
        "projects/uwm/1.webp",
        "projects/uwm/2.webp",
        "projects/uwm/3.webp",
        "projects/uwm/_4.webm",
      ],
      tech_stack: [
        "Nuxt.js",
        "Vue.js",
        "Stripe Payments",
        "Supabase",
        "Supabase Edge Functions",
        "Supabase Storage",
        "PostgreSQL",
      ],
      caseStudy: {
        problem:
          "Market organizers in Atlanta needed a self-service portal where vendors could check booth availability, book spaces, and pay online without manual back-and-forth or double bookings.",
        solution:
          "Built a full-stack booking portal powered by Nuxt.js and Supabase with a real-time availability calendar, automated booking confirmations, an organizer management dashboard, and server-verified Stripe payments.",
        highlights: [
          "End-to-end Stripe checkout flow paired with webhook handlers via Supabase Edge Functions to keep payment and reservation statuses in sync.",
          "Real-time booth availability calendar preventing conflicting reservations across market dates.",
          "Dedicated admin dashboard for organizers to manage vendors, booths, and incoming bookings.",
          "File uploads and media handling backed by Supabase Storage and PostgreSQL.",
        ],
      },
    },
    {
      title: "Ethiopian Road Authority Web-portal",
      slug: "ethiopian-road-authority-rasm",
      pinned: true,
      featured: true,
      type: "National System",
      role: "Full Stack Developer",
      description:
        "A Python Django web portal for the Ethiopian Road Authority handling heavy vehicle axle load registration, road condition inspections, digital payment integration, and operational reporting across the country.",
      liveLink: "https://irams.era.gov.et/",
      media: [
        "projects/EraRasm/1.webp",
        "projects/EraRasm/2.webp",
      ],
      tech_stack: ["Python", "Django", "PostgreSQL", "HTML/CSS"],
      caseStudy: {
        problem:
          "Heavy vehicle registration, axle load monitoring, and road inspection records needed a centralized national portal replacing fragmented manual workflows.",
        solution:
          "Developed a modular Django and PostgreSQL web platform covering axle load management, inspection tracking, integrated digital payments, and unified reporting dashboards.",
        highlights: [
          "Built the Axle Load Management module for registering and monitoring heavy vehicle loads.",
          "Implemented the Road Condition Inspection workflow to capture and review field data.",
          "Integrated digital payment processing (including Telebirr) directly into the registration flow.",
          "Enhanced the reporting dashboard to give stakeholders clearer operational visibility.",
        ],
      },
    },
    {
      title: "The Ledger Luxury Residential Apartments",
      slug: "the-ledger",
      pinned: true,
      description:
        "A luxury apartment website built on WordPress with integrated KnockCRM for lead management and lead capture workflows. Features elegant property showcases, inquiry forms, and seamless CRM integration for tracking prospective residents.",
      media: [
        "projects/TheLedger/1.webp",
        "projects/TheLedger/2.webp",
      ],
      liveLink: "https://theledger29th.com/",
      tech_stack: ["WordPress", "KnockCRM", "Lead Capture Integration"],
    },
    {
      title: "Et Legal Chatbot",
      slug: "et-legal-chatbot",
      pinned: true,
      featured: true,
      type: "AI / RAG Application",
      role: "Full Stack & AI Developer",
      description:
        "A RAG-based AI chatbot for answering Ethiopian legal questions. Combines Python and Node.js services on the backend with a Vue.js chat interface to retrieve relevant legal context and generate grounded responses.",
      githubLink: "https://github.com/Xiemingminsan/legal-ai",
      liveLink: "https://etlegalchat.tech/",
      media: [
        "projects/etlegalchat/1.webp",
        "projects/etlegalchat/2.webp",
      ],
      tech_stack: ["Python", "Node.js", "Vue.js", "AI/ML"],
      caseStudy: {
        problem:
          "Navigating Ethiopian legal texts is time-consuming and inaccessible to everyday users. Generic chatbots often hallucinate legal details without country-specific context.",
        solution:
          "Built a Retrieval-Augmented Generation (RAG) chatbot that grounds AI responses in Ethiopian legal documents, served through a split Python and Node.js backend and a clean Vue.js interface.",
        highlights: [
          "RAG pipeline retrieving relevant Ethiopian legal context before generating answers.",
          "Python service handling AI/retrieval logic paired with a Node.js API layer.",
          "Responsive Vue.js chat frontend designed for clear, readable legal Q&A.",
        ],
      },
    },
    {
      title: "Cinema Library",
      slug: "cinema-library",
      pinned: true,
      description:
        "A web application that integrates with The Movie Database (TMDb) API and Firebase to display movie ratings, reviews, and detailed information. It provides a platform for users to browse and search for their favorite films.",
      githubLink: "https://github.com/surafel-47/cinema-library",
      media: [
        "projects/CinemaLibrary/1.webp",
        "projects/CinemaLibrary/2.webp",
      ],
      tech_stack: ["React.js", "Zustand", "Firebase", "TMDb API"],
    },
    {
      title: "Addis Times Blog Sharing Platform",
      slug: "addis-times-blog",
      pinned: true,
      description:
        "A blog Sharing Site made with Vue.js, Tailwind and backend with Node.js(Express) and MongoDB. Users can create, read, update, and delete their blogs. It has a user authentication system and uses JWT for token-based authentication.",
      githubLink: "https://github.com/surafel-47/blog_mmcy",
      // liveLink: "https://project2.com",
      media: [
        "projects/AddisTimes/1.webp",
        "projects/AddisTimes/2.webp",
      ],
      tech_stack: ["Vue.js", "Express", "MongoDB", "Tailwind"],
    },
    // {
    //   title: "Mercury Shopping Web app and API for Mobile Platform",
    //   slug: "mercury-shopping-web",
    //   description:
    //     "A Model-View-Controller (MVC) architecture-style platform for shopping. Customers can sign up, sign in, and use the website or the mobile application. It uses Entity Framework to integrate SQL Server Database and Object-Table mapping. It also has an API Controller that responds to the mobile applications request!",
    //   githubLink: "https://github.com/surafel-47/MercuryShopping_ASP.NET",
    //   media: [
    //     "projects/ShoppingAsp/1.png",
    //     "projects/ShoppingAsp/2.png",
    //     "projects/ShoppingAsp/3.png",
    //     "projects/ShoppingAsp/4.png",
    //     "projects/ShoppingAsp/5.png",
    //     "projects/ShoppingAsp/6.png",
    //   ],
    //   tech_stack: ["ASP.NET", "C#", "SQL Server", "MVC"],
    // },
  ],
  mobile: [
    {
      title: "School Facial Recogintion Based Attendance App",
      slug: "school-facial-recognition-attendance",
      description:
        "An AI Platform for student attendance management where both students and teachers can login in moniter there class attendance and stats, it uses AI to scan the students present in the class room base on classroom photo and facial recongintion techonology!",
      githubLink: "https://github.com/surafel-47/hilcoe_attendance_app",
      media: [
        "projects/AttendanceApp/1.webp",
        "projects/AttendanceApp/2.webp",
      ],
      tech_stack: ["Flutter", "AI/ML", "Python"],
    },
    {
      title: "Wallpaper App",
      slug: "wallpaper-app",
      description:
        "Mobile App made with flutter using pixabay API's to Fetch Wallpaper from there backend. Users can see trending Wallpaper, Recent Wallpaper and Search Wallpapers. Users can save, and Download there favorite images. Has DarkMode feature. Uses flutter state provider.",
      githubLink: "https://github.com/surafel-47/wally_wallpaperapp",
      media: [
        "projects/WallpaperApp/_1.png",
        "projects/WallpaperApp/1.png",
        "projects/WallpaperApp/2.png",
        "projects/WallpaperApp/3.png",
      ],
      tech_stack: ["Flutter", "API", "State Management"],
    },
    {
      title: "Wef Mobile Weather App",
      slug: "wef-mobile-weather",
      description:
        "A mobile App i made with flutter that uses the Open Weather API to fetch and show the current weather around different cities across the world. This app uses flutter state provider making it seemlessly fast!",
      githubLink: "https://github.com/surafel-47/wefweatherapp",
      media: [
        "projects/WeatherApp/1.png",
        "projects/WeatherApp/2.png",
        "projects/WeatherApp/3.png",
      ],
      tech_stack: ["Flutter", "API", "Provider", "Open Weather API"],
    },
  ],
};

export const certificates = [
  {
    id: 1,
    title: "Full Stack - Web Development Certification",
    issuedBy: "MMCY TECH",
    issuedByLink: "https://mmcy.com",
    image: "/certificates/mmcy_full_stack/preview.png",
    downloadLink:
      "/certificates/mmcy_full_stack/Surafel Zewdu - Full Stack Web Dev Certificate.pdf",
    issueDate: "",
    expiryDate: "",
    credentialId: "",
    credentialUrl: "",
  },
];
