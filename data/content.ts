// ─── TYPES ────────────────────────────────────────────────────────────────

export type SocialLink = {
  label: string;
  subtitle: string;
  url: string;
  icon: string;
};

export type WorkEntry = {
  company: string;
  location: string;
  type: "PART-TIME" | "FULL-TIME" | "INTERNSHIP" | "CONTRACT";
  role: string;
  dateStart: string;
  dateEnd: string;
  description: string;
  bullets: string[];
  tags: string[];
  detailsUrl?: string;
};

export type ProjectEntry = {
  name: string;
  org: string;
  date: string;
  description: string;
  bullets: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export type VolunteerEntry = {
  role: string;
  org: string;
  orgUrl?: string;
  dateStart: string;
  dateEnd: string;
  bullets: string[];
};

export type EducationEntry = {
  institution: string;
  degree: string;
  field: string;
  dateStart: string;
  dateEnd: string;
  grade?: string;
  activities?: string[];
  courses?: string[];
};

export type IBSubject = {
  name: string;
  level: "HL" | "SL";
};

export type Publication = {
  title: string;
  venue: string;
  date: string;
  url?: string;
  status?: string;
};

export type AwardItem = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  medal?: "gold" | "silver" | "bronze";
  detailsUrl?: string;
};

export type AwardCategory = {
  title: string;
  items: AwardItem[];
};

export type UWCActivity = {
  name: string;
  role: string;
  description?: string;
};

export type TestScore = {
  name: string;
  score: string;
  issuer: string;
  date: string;
};

export type Language = {
  name: string;
  level: string;
  proficiency: number;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
};

// ─── EXPORTS ──────────────────────────────────────────────────────────────

export const hero = {
  name: "Ashraful Alam",
  tagline: "Pearson College UWC '27 · Yale Young Global Scholar",
  subline: "Student from Bangladesh · AI & Software · Competitive Programmer",
  ctaPrimary: { label: "About Me", href: "#about" },
  ctaSecondary: { label: "GitHub", href: "https://github.com/coderAshraful" },
};

export const about = {
  name: "Ashraful Alam",
  credential: "Pearson College UWC '27 · Yale Young Global Scholar",
  location: "Victoria, British Columbia, Canada",
  pronouns: "he/him",
  photo: "/profile.jpg",
  bio: [
    "I'm a student from Bangladesh, currently pursuing the International Baccalaureate Diploma at Pearson College UWC in Victoria, Canada — selected as the sole Bangladeshi candidate for the Class of 2027 on a fully funded need-based scholarship worth $139,500. My journey has taken me through mathematics olympiads, informatics competitions, and programming contests across Bangladesh.",
    "Beyond academics, I'm deeply interested in artificial intelligence, software development, and using technology to solve real-world problems. I believe in giving back through teaching and mentoring — having served as a Programming Teacher and volunteered with JAAGO Foundation for over 4 years.",
    "Currently at UWC, I'm building software projects, engaging with a community of students from over 150 countries, and working toward applying to top universities. I'm always excited to collaborate on interesting problems!",
  ],
  badges: [
    { icon: "🌍", label: "UWC Scholar" },
    { icon: "⭐", label: "Yale Young Global Scholar" },
    { icon: "📘", label: "IB Diploma Candidate" },
    { icon: "💻", label: "Competitive Programmer" },
  ],
  socialLinks: [
    {
      label: "GitHub",
      subtitle: "Open source & projects",
      url: "https://github.com/coderAshraful",
      icon: "github",
    },
    {
      label: "LinkedIn",
      subtitle: "Professional network",
      url: "https://www.linkedin.com/in/ashraful132/",
      icon: "linkedin",
    },
    {
      label: "Pearson Email",
      subtitle: "aalam52@pearsoncollege.ca",
      url: "mailto:aalam52@pearsoncollege.ca",
      icon: "mail",
    },
    {
      label: "Gmail",
      subtitle: "ashrafulalam1729@gmail.com",
      url: "mailto:ashrafulalam1729@gmail.com",
      icon: "mail",
    },
    {
      label: "Twitter / X",
      subtitle: "@AshrafulAl72242",
      url: "https://x.com/AshrafulAl72242",
      icon: "twitter",
    },
    {
      label: "Instagram",
      subtitle: "@ash.raa.ful",
      url: "https://www.instagram.com/ash.raa.ful/",
      icon: "instagram",
    },
    {
      label: "Discord",
      subtitle: "ashraful#0000",
      url: "https://discordapp.com/users/1320046603360534609",
      icon: "discord",
    },
  ] as SocialLink[],
};

export const work: WorkEntry[] = [
  {
    company: "UWC National Committee of Canada",
    location: "Victoria, BC, Canada",
    type: "PART-TIME",
    role: "Student Job",
    dateStart: "Sep 2025",
    dateEnd: "Present",
    description:
      "Supporting UWC Canada's national committee operations, contributing to selection and promotion of UWC globally.",
    bullets: [
      "Supporting UWC Canada's national committee operations",
      "Contributing to selection and promotion of UWC globally",
    ],
    tags: ["Education", "Leadership", "Non-profit"],
  },
  {
    company: "JAAGO Foundation",
    location: "Dhaka, Bangladesh",
    type: "INTERNSHIP",
    role: "Programming Teacher",
    dateStart: "Jan 2025",
    dateEnd: "May 2025",
    description:
      "Taught programming fundamentals to underprivileged students, helping build the next generation of Bangladeshi programmers.",
    bullets: [
      "Taught programming fundamentals to underprivileged students",
      "Helped build the next generation of Bangladeshi programmers",
    ],
    tags: ["Teaching", "Python", "Programming", "Education"],
  },
];

export const projects: ProjectEntry[] = [
  {
    name: "University Applications Organizer",
    org: "Personal Project",
    date: "Mar 2026",
    description:
      "Full-stack web app to track university applications, deadlines, and requirements with per-user data isolation and a clean dashboard.",
    bullets: [
      "Full-stack web app: track university apps, deadlines, requirements",
      "Clerk auth with per-user data isolation",
      "Clean dashboard with real-time status updates",
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Vercel"],
    githubUrl:
      "https://github.com/coderAshraful/university-applications-organizer",
  },
  {
    name: "Infinite Sky",
    org: "Personal Project",
    date: "Mar 2026",
    description:
      "Web-based game built with vanilla web technologies — a fun project exploring browser capabilities.",
    bullets: [
      "Web-based game built with vanilla web technologies",
      "Explores browser canvas and animation capabilities",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/coderAshraful/Infinite-Sky",
  },
];

export const volunteering: VolunteerEntry[] = [
  {
    role: "Volunteer",
    org: "UWC Bangladesh",
    dateStart: "Oct 2024",
    dateEnd: "Present",
    bullets: [
      "Supporting UWC Bangladesh selection process",
      "Organizing and participating in UWC Day events",
    ],
  },
  {
    role: "Volunteer",
    org: "JAAGO Foundation",
    dateStart: "Aug 2021",
    dateEnd: "Present",
    bullets: [
      "Youth wing volunteer driving action toward Sustainable Development Goals",
      "Mentoring students from underprivileged backgrounds",
    ],
  },
  {
    role: "Instructor",
    org: "InclusionX",
    dateStart: "Nov 2024",
    dateEnd: "Jan 2025",
    bullets: ["Teaching and instruction for inclusive education"],
  },
  {
    role: "Minister of ICT",
    org: "Student Cabinet — Hasan Ali Govt. High School",
    dateStart: "Feb 2023",
    dateEnd: "Jan 2024",
    bullets: [
      "Founded the school's first computer club",
      "Led technology initiatives for the student body",
    ],
  },
  {
    role: "Minister of Water Resources",
    org: "Student Cabinet — Hasan Ali Govt. High School",
    dateStart: "Feb 2022",
    dateEnd: "Jan 2023",
    bullets: [
      "Led water resources awareness campaigns",
      "Coordinated inter-school environmental initiatives",
    ],
  },
  {
    role: "Executive Committee Member",
    org: "Hasan Ali Govt. High School Science Club",
    dateStart: "Jan 2022",
    dateEnd: "Jan 2024",
    bullets: [
      "Organized science fairs and STEM workshops",
      "Coordinated club activities and competitions",
    ],
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Pearson College UWC",
    degree: "IB Diploma",
    field: "Science",
    dateStart: "Sep 2025",
    dateEnd: "May 2027",
    activities: [
      "Programming Club",
      "Global Lunch",
      "College Assembly",
      "Girls on the Move",
      "Badminton",
      "Outrigger Canoeing",
      "Learn to Swim",
    ],
  },
  {
    institution: "Dhaka College",
    degree: "Grade 11",
    field: "Science",
    dateStart: "2024",
    dateEnd: "2025",
    grade: "GPA 5.0/5.0",
  },
  {
    institution: "Alliance Française de Dhaka",
    degree: "DELF A1 Tout Public",
    field: "French",
    dateStart: "Oct 2024",
    dateEnd: "Mar 2025",
  },
  {
    institution: "Hasan Ali Government High School",
    degree: "SSC",
    field: "Science",
    dateStart: "2019",
    dateEnd: "2024",
    grade: "GPA 5.0/5.0",
  },
];

export const ibSubjects: IBSubject[] = [
  { name: "Mathematics: Analysis and Approaches", level: "HL" },
  { name: "Physics", level: "HL" },
  { name: "Economics", level: "HL" },
  { name: "English A: Language and Literature", level: "SL" },
  { name: "French AB Initio", level: "SL" },
  { name: "Chemistry", level: "SL" },
];

export const publications = {
  papers: [] as Publication[],
  articles: [] as Publication[],
  comingSoon: true,
};

export const awards = {
  stats: [
    { label: "UWC Scholar" },
    { label: "Yale YGS" },
    { label: "4× BdMO Winner" },
    { label: "BD Informatics Top 5" },
  ],
  categories: [
    {
      title: "Scholarships & Recognition",
      items: [
        {
          title: "Fully Funded UWC Scholarship",
          issuer: "Pearson College UWC",
          date: "May 2025",
          description:
            "Awarded a fully funded need-based scholarship worth $139,500 to attend Pearson College UWC as the sole Bangladeshi candidate for the Class of 2027.",
          medal: "gold" as const,
        },
        {
          title: "Yale Young Global Scholars 2026",
          issuer: "Yale University",
          date: "Dec 2025",
          description:
            "Selected to attend Yale Young Global Scholars, a prestigious academic enrichment program for outstanding high school students.",
          medal: "gold" as const,
        },
      ],
    },
    {
      title: "Olympiads & Competitions",
      items: [
        {
          title: "Bangladesh Mathematical Olympiad — National Winner",
          issuer: "Bangladesh Mathematical Olympiad Committee",
          date: "2022, 2023, 2024, 2025",
          description:
            "Four-time national winner of the Bangladesh Mathematical Olympiad (BdMO).",
          medal: "gold" as const,
        },
        {
          title: "Bangladesh Olympiad in Informatics 2025 — 4th National",
          issuer: "Bangladesh Olympiad in Informatics",
          date: "Feb 2025",
          description:
            "Ranked 4th nationally in the Bangladesh Olympiad in Informatics 2025.",
          medal: "silver" as const,
        },
        {
          title: "Bangladesh AI Olympiad 2025 — 23rd Preliminary",
          issuer: "Bangladesh AI Olympiad",
          date: "May 2025",
          description: "Ranked 23rd in the preliminary round.",
        },
        {
          title: "National High School Programming Contest 2025 — 5th Dhaka Regional",
          issuer: "NHSPC",
          date: "May 2025",
          description: "Ranked 5th in the Dhaka Regional of NHSPC 2025.",
          medal: "bronze" as const,
        },
        {
          title: "Father Timm Memorial Programming Contest 5.0",
          issuer: "Notre Dame College",
          date: "May 2025",
          description:
            "Ranked 11th in Preliminary round and 16th Nationally in FTMPC 5.0.",
        },
        {
          title: "Father Timm Memorial Programming Contest 4.0",
          issuer: "Notre Dame College",
          date: "Jun 2024",
          description: "Ranked 26th Nationally in FTMPC 4.0.",
        },
      ],
    },
    {
      title: "Leadership & Other",
      items: [
        {
          title: "Novo Theatre Programming Contest 2025 — 1st Place",
          issuer: "Novo Theatre",
          date: "Apr 2025",
          description:
            "Won 1st place in the Novo Theatre Programming Contest 2025.",
          medal: "gold" as const,
        },
        {
          title: "International Art Competition UNEP — 1st Prize",
          issuer: "UNEP",
          date: "Jun 2024",
          description:
            "Won 1st Prize in the International Art Competition organized by UNEP.",
          medal: "gold" as const,
        },
        {
          title: "National High School Debating Championships — 7th Best Speaker",
          issuer: "Bangladesh Debating Council",
          date: "Jul 2024",
          description:
            "Ranked 7th Best Speaker at the National High School Debating Championships.",
          medal: "bronze" as const,
        },
        {
          title: "Academic Excellence Award — Ranked 1st, SSC Board Exam",
          issuer: "Hasan Ali Government High School",
          date: "May 2024",
          description:
            "Awarded Academic Excellence for ranking 1st in the SSC Board Exam.",
          medal: "gold" as const,
        },
      ],
    },
  ] as AwardCategory[],
};

export const uwc = {
  school: "Pearson College UWC",
  location: "Victoria, BC, Canada",
  dateStart: "Sep 2025",
  dateEnd: "May 2027",
  overview:
    "Pearson College UWC is one of the world's most prestigious international boarding schools, bringing together students from over 155 countries to live, learn, and create change together. I was selected as the sole Bangladeshi candidate for the Class of 2027 on a fully funded need-based scholarship — an experience that has profoundly expanded my worldview and commitment to global citizenship.",
  scholarship: {
    amount: "$139,500",
    description:
      "Fully funded need-based scholarship covering tuition, room, board, and activities for the full two-year IB Diploma programme.",
  },
  ibSubjects,
  activities: [
    {
      name: "Programming Club",
      role: "Member",
      description: "Collaborative coding and competitive programming practice",
    },
    {
      name: "Global Lunch",
      role: "Participant",
      description: "Cross-cultural exchange through shared meals and stories",
    },
    {
      name: "College Assembly",
      role: "Participant",
      description: "Student governance and community decision-making",
    },
    {
      name: "Girls on the Move",
      role: "Ally",
      description: "Supporting gender equity initiatives on campus",
    },
    {
      name: "Badminton",
      role: "Player",
      description: "Recreational and competitive badminton",
    },
    {
      name: "Outrigger Canoeing",
      role: "Paddler",
      description: "Traditional Pacific canoe racing on the ocean",
    },
    {
      name: "Learn to Swim",
      role: "Student",
      description: "Developing water safety and swimming skills",
    },
  ] as UWCActivity[],
  stats: [
    { value: "155+", label: "Countries in cohort" },
    { value: "$139,500", label: "Scholarship awarded" },
    { value: "2 Years", label: "IB Programme" },
    { value: "1 of 1", label: "Sole Bangladeshi" },
  ],
};

export const more = {
  testScores: [
    {
      name: "IELTS",
      score: "7.0 / 9.0",
      issuer: "British Council",
      date: "Jul 2024",
    },
  ] as TestScore[],
  languages: [
    { name: "Bengali", level: "Native", proficiency: 100 },
    { name: "English", level: "Fluent", proficiency: 95 },
    { name: "French", level: "Elementary", proficiency: 30 },
    { name: "Hindi", level: "Elementary", proficiency: 25 },
  ] as Language[],
  certifications: [
    {
      name: "Introduction to Subagents",
      issuer: "Anthropic",
      date: "Mar 2026",
    },
    {
      name: "AI Python for Beginners",
      issuer: "DeepLearning.AI",
      date: "Jun 2025",
    },
    {
      name: "DELF A1 Tout Public",
      issuer: "Alliance Française de Dhaka",
      date: "Apr 2025",
    },
    {
      name: "1 Minute Typing Test",
      issuer: "Typing.com",
      date: "Jun 2025",
    },
  ] as Certification[],
};

export const footer = {
  name: "Ashraful Alam",
  tagline: "Pearson College UWC '27 · Yale Young Global Scholar",
  location: "Victoria, BC, Canada",
  chips: [
    "UWC '27",
    "Yale Young Global Scholar",
    "4× BdMO National Winner",
  ],
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Awards", href: "#awards" },
    { label: "Publications", href: "#publications" },
    { label: "Volunteering", href: "#volunteering" },
    { label: "UWC", href: "#uwc" },
  ],
  profileLinks: [
    { label: "GitHub", url: "https://github.com/coderAshraful" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ashraful132/" },
    { label: "Twitter/X", url: "https://x.com/AshrafulAl72242" },
    { label: "Instagram", url: "https://www.instagram.com/ash.raa.ful/" },
    {
      label: "Discord",
      url: "https://discordapp.com/users/1320046603360534609",
    },
  ],
};
