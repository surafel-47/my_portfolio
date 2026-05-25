export const projects = {
  web: [
    {
      title: "Upper West Farmers Market Booth Reservation Portal",
      slug: "upper-west-farmers-market",
      pinned: true,
      description:
        "A Web Portal for booth rentals at for an indoor farmers market in Atlanta, USA. Built for a US client, the system allows vendors to browse available booths, make reservations, and complete secure payments. Features include real-time availability calendar, automated confirmations, admin dashboard for market organizers, and end-to-end Stripe payment integration with webhooks for payment status handling.",
      media: [
        "projects/uwm/_1.png",
        "projects/uwm/_2.png",
        "projects/uwm/_3.png",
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
    },
    {
      title: "Ethiopian Road Authority Web-portal",
      slug: "ethiopian-road-authority-rasm",
      pinned: true,
      description:
        "A Python Django Web-portal for Ethiopian Road Authority. Axle Load/Veichle Load Managment and Monitoring System",
      liveLink: "https://irams.era.gov.et/",
      media: [
        "projects/EraRasm/_1.png",
        "projects/EraRasm/_2.png",
        "projects/EraRasm/2.png",
        "projects/EraRasm/3.png",
        "projects/EraRasm/1.png",
      ],
      tech_stack: ["Python", "Django", "PostgreSQL", "HTML/CSS"],
    },
    {
      title: "The Ledger Luxury Residential Apartments",
      slug: "the-ledger",
      pinned: true,
      description:
        "A luxury apartment website built on WordPress with integrated KnockCRM for lead management and lead capture workflows. Features elegant property showcases, inquiry forms, and seamless CRM integration for tracking prospective residents.",
      media: [
        "projects/TheLedger/1.png",
        "projects/TheLedger/2.png",
        "projects/TheLedger/3.png",
      ],
      liveLink: "https://theledger29th.com/",
      tech_stack: ["WordPress", "KnockCRM", "Lead Capture Integration"],
    },
    {
      title: "Et Legal Chatbot",
      slug: "et-legal-chatbot",
      pinned: true,
      description:
        "A RAG based Chatbot for Answering Ethiopian Legal Questions, it uses AI to answer legal questions and provide legal advice to users. It uses Python and Node.js for the backend and Vue.js frontend",
      githubLink: "https://github.com/Xiemingminsan/legal-ai",
      liveLink: "https://etlegalchat.tech/",
      media: [
        "projects/etlegalchat/_1.png",
        "projects/etlegalchat/1.png",
        "projects/etlegalchat/2.png",
      ],
      tech_stack: ["Python", "Node.js", "Vue.js", "AI/ML"],
    },
    {
      title: "Cinema Library",
      slug: "cinema-library",
      pinned: true,
      description:
        "A web application that integrates with The Movie Database (TMDb) API and Firebase to display movie ratings, reviews, and detailed information. It provides a platform for users to browse and search for their favorite films.",
      githubLink: "https://github.com/surafel-47/cinema-library",
      media: [
        "projects/CinemaLibrary/_1.png",
        "projects/CinemaLibrary/1.png",
        "projects/CinemaLibrary/2.png",
        "projects/CinemaLibrary/3.png",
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
        "projects/AddisTimes/_1.png",
        "projects/AddisTimes/1.jpg",
        "projects/AddisTimes/2.jpg",
        "projects/AddisTimes/3.jpg",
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
        "projects/AttendanceApp/_1.png",
        "projects/AttendanceApp/2.png",
        "projects/AttendanceApp/3.png",
        "projects/AttendanceApp/4.png",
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
