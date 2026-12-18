export interface CategorizedSkillGroup {
  id: string;
  category: string;
  items: {
    name: string;
    status: "Working Knowledge" | "Familiar" | "Learning";
    detail: string;
  }[];
}

export interface InterestItem {
  title: string;
  tag: string;
  summary: string;
  focusAreas: string[];
}

export interface SoftSkillItem {
  name: string;
  context: string;
}

export interface PortfolioProject {
  slug: string;
  indexLabel: string;
  category: string;
  title: string;
  subtitle: string;
  featuredOnHome?: boolean;
  image?: string;
  imageKind?: "photo" | "screenshot";
  imageAlt?: string;
  gallery?: { src: string; caption: string; kind: "photo" | "screenshot" }[];
  problem: string;
  objective?: string;
  approach?: string;
  contribution: string;
  outcome: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export type CertCategory =
  | "Mechanical Engineering"
  | "CAD and Engineering Software"
  | "Renewable Energy"
  | "Programming"
  | "AI and Technology"
  | "Professional Development";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: CertCategory;
  featured?: boolean;
  date?: string;
  credentialId?: string;
  summary: string;
  credentialUrl?: string;
  fileUrl?: string;
}

export interface GalleryPhoto {
  src: string;
  title: string;
  caption: string;
  date?: string;
  aspect?: "4:3" | "4:5";
}

export interface ActivityEntry {
  title: string;
  role: string;
  date: string;
  organization: string;
  contribution: string;
  learning: string;
  featured?: boolean;
}

export interface EducationItem {
  degree: string;
  institution: string;
  university?: string;
  period: string;
  score?: string;
  focus: string[];
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  status: "Ongoing" | "Completed";
  type: string;
  summary: string;
  points: string[];
}

export const portfolio = {
  profile: {
    name: "SIDDHI DATTATRAY PATIL",
    shortName: "Siddhi Patil",
    initials: "SP",
    title: "B.Tech Mechanical Engineer",
    leadershipRole: "President-Elect | ISHRAE Student Chapter, KBTCOE",
    tagline: "Engineering Ideas Into Real-World Possibilities.",
    homeIntro:
      "Mechanical Engineering student exploring mechanical design, automotive systems, HVAC&R, emerging technologies and practical engineering innovation.",
    email: "patilsiddhi168@gmail.com",
    phone: "+91 81800 92764",
    location: "Nashik, Maharashtra, India",
    github: "https://github.com/Siddhi-patil29",
    linkedin: "https://www.linkedin.com/in/siddhi-patil29",
    linkedinAlt: "https://www.linkedin.com/in/siddhi-p-6a47b2344",
    googleDev: "https://g.dev/siddhi29patil",
    portfolioUrl: "https://siddhipatilportfolio.vercel.app/",
    profileImage: "/profile.jpg",
    introAvatarImage: "/intro-avatar.jpg",
    resumeUrl: "/resume.pdf",
  },

  about: {
    summary:
      "I am a second-year B.Tech Mechanical Engineering student at M. V. P.'s KBTCOE, Nashik (Savitribai Phule Pune University, 2025–2029) with a 9.05 first-year CGPA (Sem I: 8.86 · Sem II: 9.23). Alongside core mechanical, automotive, and HVAC&R engineering, I build embedded automation prototypes, Python vision tools, and practical AI-assisted software systems.",
    academic: {
      degree: "B.Tech Mechanical Engineering",
      college: "KBTCOE, Nashik",
      university: "Savitribai Phule Pune University",
      duration: "2025–2029",
      cgpa: "9.05 / 10",
      sem1: "8.86",
      sem2: "9.23",
    },
    pillars: [
      {
        label: "Mechanical & Thermal Foundations",
        detail:
          "Engineering mechanics, thermodynamics, computational fluid mechanics, and manufacturing processes at KBTCOE.",
      },
      {
        label: "Automotive & Clean Mobility",
        detail:
          "EV 2W/3W battery swapping architectures, vehicle subsystem study, and SAE TIFAN / AGROWARRIORS involvement.",
      },
      {
        label: "CAD & Engineering Analysis",
        detail:
          "2D/3D engineering drawings in AutoCAD, CAD/CAM principles, and MATLAB computational modeling.",
      },
      {
        label: "HVAC&R & Sustainability",
        detail:
          "Solar PV design, low-GWP ozone-safe refrigeration, and ISHRAE Student Chapter technical leadership.",
      },
    ],
  },

  skillGroups: [
    {
      id: "mechanical",
      category: "Mechanical Engineering",
      items: [
        {
          name: "Engineering Mechanics",
          status: "Working Knowledge",
          detail: "Force equilibrium, truss analysis, friction, centroids, and rigid-body dynamics.",
        },
        {
          name: "Thermodynamics",
          status: "Working Knowledge",
          detail: "First and second laws, steam cycles, heat transfer basics, and refrigeration cycles.",
        },
        {
          name: "Manufacturing Fundamentals",
          status: "Familiar",
          detail: "Machining tolerances, forming workflows, and shop-floor fabrication awareness.",
        },
        {
          name: "Mechanical Design",
          status: "Working Knowledge",
          detail: "Orthographic assemblies, tolerance awareness, and structural part layout.",
        },
        {
          name: "Automotive Engineering",
          status: "Familiar",
          detail: "Vehicle subsystem study through SAE TIFAN, AGROWARRIORS, and EV swapping design.",
        },
      ],
    },
    {
      id: "cad-tools",
      category: "CAD and Engineering Tools",
      items: [
        {
          name: "AutoCAD 2D and 3D",
          status: "Working Knowledge",
          detail: "2D orthographic projection, technical dimensioning, and 3D bracket geometry (SourceCAD).",
        },
        {
          name: "CAD/CAM",
          status: "Learning",
          detail: "Part representation, surface workflows, and manufacturable geometry.",
        },
        {
          name: "MATLAB",
          status: "Familiar",
          detail: "Matrix computation, engineering plotting, and numerical modeling (MathWorks Onramp).",
        },
      ],
    },
    {
      id: "programming",
      category: "Programming and Technology",
      items: [
        {
          name: "C / C++",
          status: "Working Knowledge",
          detail: "Cognifyz C/C++ internship, DSA with C++ bootcamp, and embedded control logic.",
        },
        {
          name: "Python",
          status: "Working Knowledge",
          detail: "IIT Bombay Spoken Tutorial (90.00%), One Roadmap certification, and vision utilities.",
        },
        {
          name: "Arduino & Embedded Systems",
          status: "Working Knowledge",
          detail: "Moisture-sensor actuation thresholds and hardware prototype testing.",
        },
        {
          name: "OpenCV & MediaPipe",
          status: "Familiar",
          detail: "Real-time webcam landmark detection mapped to OS cursor and brightness control.",
        },
        {
          name: "Generative AI & Prompt Engineering",
          status: "Working Knowledge",
          detail: "Gemini API workflows, AutoGen concepts, NotebookLM, and structured prompt playbooks.",
        },
        {
          name: "Next.js and TypeScript",
          status: "Working Knowledge",
          detail: "Full-stack React/Next.js web applications deployed with Supabase on Vercel.",
        },
      ],
    },
    {
      id: "hvac-sustainability",
      category: "HVAC&R and Sustainability",
      items: [
        {
          name: "HVAC&R Fundamentals",
          status: "Working Knowledge",
          detail: "Thermal comfort, psychrometrics awareness, and ISHRAE technical leadership.",
        },
        {
          name: "Refrigeration",
          status: "Familiar",
          detail: "Low-GWP ozone-safe refrigeration pathways studied for Daikin Poster Competition.",
        },
        {
          name: "Renewable Energy",
          status: "Familiar",
          detail: "Clean power integration and industrial wind/thermal plant exposure (Jamgaon & Eklahare).",
        },
        {
          name: "Solar PV",
          status: "Working Knowledge",
          detail: "HeatSpring Solar PV Design coursework & rooftop solar inspection for SIH 2026.",
        },
        {
          name: "EV Technology",
          status: "Working Knowledge",
          detail: "Modular 2W/3W battery swapping bay concept and BMS safety architecture.",
        },
      ],
    },
  ] as CategorizedSkillGroup[],

  softSkills: [
    "Leadership",
    "Communication",
    "Public Speaking",
    "Team Coordination",
    "Problem Solving",
    "Collaboration",
    "Event Management",
    "Time Management",
  ],

  softSkillDetails: [
    {
      name: "Leadership",
      context: "President-Elect (ISHRAE KBTCOE), Team Sustainable Leader (SIH 2026), and DSO Cricket Captain.",
    },
    {
      name: "Communication",
      context: "Translating technical engineering concepts clearly across multidisciplinary teams and juries.",
    },
    {
      name: "Public Speaking",
      context: "Anchored ISHRAE Student Chapter installations, 'AI in HVAC&R' seminars, and MESA sessions.",
    },
    {
      name: "Team Coordination",
      context: "Secretary at MESA and Operations & Logistics Lead at Team Forge.",
    },
    {
      name: "Problem Solving",
      context: "Applying structured mechanical & algorithmic debugging across SIH blueprints and hardware builds.",
    },
    {
      name: "Collaboration",
      context: "Cross-branch execution across mechanical, computer, and electrical student members.",
    },
    {
      name: "Event Management",
      context: "Coordinating guest lectures, lamp-lighting protocols, and student chapter technical sessions.",
    },
    {
      name: "Time Management",
      context: "Balancing 9.05 CGPA coursework alongside chapter governance, internships, and state-level sports.",
    },
  ] as SoftSkillItem[],

  interests: [
    {
      title: "Automotive R&D",
      tag: "Mobility & Subsystems",
      summary:
        "Exploring drivetrain architecture, vehicle dynamics fundamentals, and clean 2W/3W electrified platforms.",
      focusAreas: ["SAE TIFAN", "Team AGROWARRIORS", "EV Battery Swapping"],
    },
    {
      title: "Mechanical Design",
      tag: "Core Engineering",
      summary:
        "Structural part layout, orthographic assemblies, manufacturing tolerances, and mechanism reliability.",
      focusAreas: ["Engineering Mechanics", "Part Assemblies", "Tolerance Awareness"],
    },
    {
      title: "CAD / CAM",
      tag: "Digital Prototyping",
      summary:
        "Transforming engineering sketches into accurate 2D/3D CAD geometry and manufacturable workflows.",
      focusAreas: ["AutoCAD 2D/3D", "Technical Dimensioning", "MATLAB"],
    },
    {
      title: "HVAC&R",
      tag: "Thermal Systems",
      summary:
        "Heat transfer, refrigeration cycles, low-GWP refrigerants, and AI-assisted climate control awareness.",
      focusAreas: ["ISHRAE KBTCOE", "Daikin Poster Showcase", "Low-GWP Cooling"],
    },
    {
      title: "EV Technology",
      tag: "Clean Transport",
      summary:
        "Swappable modular battery cassettes, charge-buffering stations, and battery safety monitoring.",
      focusAreas: ["SIH 2026 Concept", "Modular 3.6 kWh Bays", "Telemetry Dashboard"],
    },
    {
      title: "Renewable Energy",
      tag: "Sustainable Power",
      summary:
        "Solar PV array sizing, wind-turbine field exposure, and practical industrial efficiency studies.",
      focusAreas: ["Solar PV Design", "Suzlon Wind Farm Visit", "Eklahare Thermal Study"],
    },
  ] as InterestItem[],

  experience: [
    {
      title: "Prompt Engineering Intern",
      organization: "Future Interns",
      period: "December 2026 – Present",
      status: "Ongoing",
      type: "Internship · Remote",
      summary:
        "Developing applied prompt engineering workflows across SaaS copywriting, UGC ad pipelines, and local HVAC&R SEO systems.",
      points: [
        "Built CopyCraft AI using React, TypeScript, React Three Fiber, and Google Gemini API.",
        "Engineered UGC AdCraft AI scripting and Synthesia presenter workflows.",
        "Created Nashik ClimateCare SEO keyword cluster architecture for cooling services.",
      ],
    },
    {
      title: "AI Automation Intern",
      organization: "TXON",
      period: "December 2026 – Present",
      status: "Ongoing",
      type: "Internship · Remote",
      summary:
        "Designing automated AI workflows and structured prompt orchestration pipelines.",
      points: [
        "Building repeatable automation sequences and prompt-evaluation workflows.",
      ],
    },
    {
      title: "C/C++ Intern",
      organization: "Cognifyz Technologies",
      period: "December 2025 – March 2026",
      status: "Completed",
      type: "Internship · Remote",
      summary:
        "Completed structured C and C++ programming deliverables focusing on logic, arrays, pointers, and modular functions.",
      points: [
        "Built core console applications and algorithmic problem-solving tasks in C and C++.",
      ],
    },
    {
      title: "Engineering & Tech Intern",
      organization: "Scaler School of Technology",
      period: "June 2025 – July 2025",
      status: "Completed",
      type: "10-Week Summer Program · Remote",
      summary:
        "Completed a 10-week summer engineering and software foundation program.",
      points: [
        "Applied structured problem decomposition across foundational coding exercises.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      slug: "engineerready-ai",
      indexLabel: "01",
      category: "FULL-STACK WEB APPLICATION · PLACEMENT READINESS",
      title: "EngineerReady AI",
      subtitle: "Next.js & Supabase Multi-Branch Engineering Preparation Platform",
      featuredOnHome: true,
      image: "/images/projects/engineerready-ai.png",
      imageKind: "screenshot",
      imageAlt: "EngineerReady AI live web application dashboard screenshot",
      problem:
        "Engineering students across core and software branches lack one structured workspace for resume screening and interview readiness.",
      contribution:
        "Architected and deployed the Next.js + TypeScript frontend, Supabase auth/persistence, and branch learning flows.",
      outcome:
        "Launched live on Vercel supporting Mechanical, CSE, ECE, Electrical, Civil, and Chemical student tracks.",
      overview:
        "A live multi-branch engineering placement platform combining AI resume analysis, mock interview workflows, and personalized branch study plans built with Next.js, TypeScript, Tailwind CSS, and Supabase.",
      highlights: [
        "Branch-specific learning paths covering Mechanical and software disciplines",
        "Resume feedback & career preparation workspace backed by Supabase",
        "Deployed publicly on Vercel with responsive desktop and mobile views",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
      liveUrl: "https://engineerready-ai.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/EngineerReady-AI",
    },
    {
      slug: "solar-ev-battery-swapping-system",
      indexLabel: "02",
      category: "SIH 2026 · CLEAN MOBILITY & MECHANICAL SYSTEM",
      title: "Solar EV Battery Swapping System",
      subtitle: "Team Sustainable · Off-Grid Solar-Buffered 2W/3W Swapping Architecture",
      featuredOnHome: true,
      image: "/images/projects/solar-ev-swapping.jpg",
      imageKind: "photo",
      imageAlt: "Solar-powered EV battery swapping station architectural concept",
      gallery: [
        {
          src: "/images/projects/solar-ev-swapping.jpg",
          caption: "Solar EV Battery Swapping Station Architecture",
          kind: "photo",
        },
        {
          src: "/images/events/sih-pitch-presentation.jpg",
          caption: "Smart India Hackathon 2026 Live Technical Approach Pitch",
          kind: "photo",
        },
        {
          src: "/images/projects/sih-team-sustainable-banner.jpg",
          caption: "Team Sustainable Official SIH 2026 Engineering Squad",
          kind: "photo",
        },
        {
          src: "/images/projects/rooftop-solar-inspection.jpg",
          caption: "Rooftop Solar PV Field Survey & Array Inspection",
          kind: "photo",
        },
      ],
      problem:
        "Electric two- and three-wheeler riders lose productive hours waiting for slow grid-dependent charging.",
      contribution:
        "Led Team Sustainable on tilted solar PV sizing, modular cassette swapping layout, and live technical presentation.",
      outcome:
        "Presented the end-to-end solar-storage swapping blueprint at Smart India Hackathon 2026 internal evaluations.",
      overview:
        "An off-grid-capable solar-assisted battery swapping hub combining a 20 kW tilted rooftop PV canopy, MPPT charge regulation, BMS-monitored 3.6 kWh battery cassettes, Arduino edge sensing, and an operator web dashboard.",
      highlights: [
        "Tilted Solar PV + MPPT array paired with local battery energy buffer",
        "Modular swappable battery bays sized for 2W/3W urban EV fleets",
        "Full system architecture & live pitch defended in front of SIH faculty jury",
      ],
      technologies: ["Solar PV Design", "Battery Storage", "Mechanical Layout", "Arduino", "EV Mobility"],
    },
    {
      slug: "copycraft-ai",
      indexLabel: "03",
      category: "GENERATIVE AI SAAS · FUTURE INTERNS TASK 01",
      title: "CopyCraft AI",
      subtitle: "React Three Fiber & Gemini API Website Copywriting Studio",
      featuredOnHome: true,
      image: "/images/projects/copycraft-ai.png",
      imageKind: "screenshot",
      imageAlt: "CopyCraft AI deployed SaaS interface screenshot",
      problem:
        "Early-stage builders spend excessive time writing cohesive landing-page messaging across headlines and CTAs.",
      contribution:
        "Built the TypeScript UI, structured prompt templates, Google Gemini integration, and Vercel deployment.",
      outcome:
        "Shipped a live SaaS web app generating tailored conversion copy on demand.",
      overview:
        "A deployed prompt-engineered SaaS application combining interactive React Three Fiber visuals with structured Google Gemini prompts for product messaging generation.",
      highlights: [
        "Multi-format landing copy and CTA generation powered by Gemini API",
        "Clean React + TypeScript interface deployed live on Vercel",
      ],
      technologies: ["React", "TypeScript", "React Three Fiber", "Gemini API"],
      liveUrl: "https://future-pe-01-sepia.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_01",
    },
    {
      slug: "arduino-automatic-clothesline",
      indexLabel: "04",
      category: "MECHATRONICS · EMBEDDED HARDWARE PROTOTYPE",
      title: "Arduino Automatic Clothesline",
      subtitle: "Rain-Sensing Automated Retraction Prototype",
      featuredOnHome: true,
      image: "/images/projects/arduino-prototype-demo.jpg",
      imageKind: "photo",
      imageAlt: "Arduino hardware prototype demonstration with team and IDE",
      problem:
        "Sudden rain showers soak outdoor household drying racks when nobody is present to retract them.",
      contribution:
        "Programmed the Arduino C++ threshold loop connecting the rain sensor module to actuator retraction control.",
      outcome:
        "Demonstrated a working physical scale prototype reacting automatically to moisture detection.",
      overview:
        "An electromechanical prototype pairing a resistive rain-drop sensor module with debounced C++ microcontroller logic on Arduino to trigger rack retraction beneath protective cover.",
      highlights: [
        "Physical scale prototype demonstrated live with Arduino IDE",
        "Debounced moisture threshold sensing with deterministic motor actuation",
      ],
      technologies: ["Arduino", "C++", "Rain Sensor Module", "Mechatronics"],
    },
    {
      slug: "opencv-mediapipe-gesture-control",
      indexLabel: "05",
      category: "COMPUTER VISION · PYTHON AUTOMATION",
      title: "OpenCV + MediaPipe Gesture Control",
      subtitle: "Touchless Webcam Hand-Gesture & Eye-Blink Windows Controller",
      problem:
        "Hands-busy workshop environments make physical keyboard and mouse interaction inconvenient.",
      contribution:
        "Implemented real-time MediaPipe hand and facial landmark tracking in Python mapped to PyAutoGUI OS actions.",
      outcome:
        "Published a working touchless controller supporting cursor tracking, brightness adjustment, and blink zoom.",
      overview:
        "A Python computer-vision utility translating webcam hand landmarks into smooth OS pointer control and facial eye-aspect ratios into accessibility zoom triggers.",
      highlights: [
        "Dual-hand gesture separation for cursor motion and display brightness",
        "Eye-blink landmark threshold for touchless Magnifier zoom",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      repoUrl: "https://github.com/Siddhi-patil29/Gesture_Control",
    },
    {
      slug: "nashik-climatecare-seo",
      indexLabel: "06",
      category: "HVAC&R SEO · FUTURE INTERNS TASK 03",
      title: "Nashik ClimateCare SEO Project",
      subtitle: "Structured Local SEO Strategy for HVAC&R Services",
      problem:
        "Regional HVAC&R service providers struggle to structure technical service pages around high-intent customer queries.",
      contribution:
        "Designed an HVAC&R topic cluster, technical FAQ map, and local SEO prompt playbook tailored for Nashik.",
      outcome:
        "Delivered a repeatable content architecture connecting cooling engineering terms to local search intent.",
      overview:
        "Combines domain familiarity from ISHRAE HVAC&R study with structured SEO keyword clustering for AC servicing, indoor air quality, and refrigeration maintenance.",
      highlights: [
        "Pillar page + 5 supporting HVAC&R intent articles (S1–S5) mapped for Nashik local SEO",
        "Covered AC cooling faults, preventive maintenance, Split vs Window comparison, and energy reduction",
        "Published open specification repository on GitHub",
      ],
      technologies: ["Prompt Engineering", "Local SEO", "HVAC&R"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_03",
    },
    {
      slug: "ugc-adcraft-ai",
      indexLabel: "07",
      category: "AI VIDEO WORKFLOW · FUTURE INTERNS TASK 02",
      title: "UGC AdCraft AI",
      subtitle: "Automated UGC Campaign Scripting & Synthesia Pipeline",
      image: "/images/projects/ugc-adcraft-poster.jpg",
      imageKind: "screenshot",
      imageAlt: "boAt Airdopes 141 Gen 2 campaign poster deliverable from FUTURE_PE_02",
      problem:
        "Producing consistent short-form product explainers manually slows down iterative marketing tests.",
      contribution:
        "Authored structured hook-body-CTA prompt templates and Synthesia presenter production scripts for boAt Airdopes 141 Gen 2.",
      outcome:
        "Delivered a reusable multi-variant UGC script and presenter workflow repository.",
      overview:
        "A prompt engineering case study pairing consumer hardware feature extraction with paced AI video presenter scripting.",
      highlights: [
        "Structured audience-persona prompt templates and video pacing sheets",
        "Full deliverables documented on GitHub",
      ],
      technologies: ["Prompt Engineering", "Synthesia AI", "Content Systems"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_02",
    },
    {
      slug: "energy-guard",
      indexLabel: "08",
      category: "SUSTAINABILITY WEB TOOL",
      title: "Energy Guard",
      subtitle: "12-Month Electricity Wastage & Rooftop Solar Cue Analyzer",
      problem:
        "Residential and workshop users rarely detect seasonal idle-load spikes from raw monthly electricity bills.",
      contribution:
        "Developed the browser-based consumption analyzer highlighting off-peak wastage and solar transition triggers.",
      outcome:
        "Released an open-source lightweight energy tracking tool on GitHub.",
      overview:
        "A clean front-end analytical utility evaluating 12 months of electricity consumption to flag anomalous idle loads and estimate rooftop PV suitability.",
      highlights: [
        "Idle-load anomaly checks across annual utility usage data",
        "Rooftop solar adoption recommendations built in vanilla JS",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Energy Analytics"],
      repoUrl: "https://github.com/Siddhi-patil29/Energy-Guard",
    },
    {
      slug: "daikin-ozone-safe-refrigeration",
      indexLabel: "09",
      category: "HVAC&R RESEARCH · DAIKIN GLOBAL COMPETITION",
      title: "Daikin Ozone-Safe Smart Refrigeration Poster",
      subtitle: "Cooling the World, Protecting Its Shield · REFCOLD India 2026",
      problem:
        "High-GWP and ozone-depleting refrigerants remain a major environmental challenge across cold-chain cooling.",
      contribution:
        "Researched low-GWP refrigerant pathways and smart monitoring strategies, presenting at Daikin Global Student Poster Competition 2026.",
      outcome:
        "Represented ISHRAE KBTCOE Student Chapter at REFCOLD India 2026 technical poster showcase.",
      overview:
        "Technical poster study examining eco-friendly refrigerant transitions, smart thermal fault sensing, and sustainable HVAC&R lifecycle efficiency.",
      highlights: [
        "Low-GWP refrigerant alternatives & ozone protection evaluation",
        "Presented under ISHRAE REFCOLD India student competition platform",
      ],
      technologies: ["HVAC&R", "Low-GWP Refrigerants", "Thermal Engineering"],
    },
  ] as PortfolioProject[],

  cocurricular: {
    activities: [
      {
        title: "ISHRAE Student Chapter, KBTCOE",
        role: "President-Elect (2026–27)",
        date: "2026 – 2027",
        organization: "Indian Society of Heating, Refrigerating and Air-Conditioning Engineers",
        contribution:
          "Appointed President-Elect on the 2026–27 executive board; anchored chapter installation & 'AI in HVAC&R' seminars, led lamp-lighting ceremonies, and coordinated industry guest lectures.",
        learning:
          "Technical chapter governance, HVAC&R industry networking, and large-auditorium event leadership.",
        featured: true,
      },
      {
        title: "Smart India Hackathon (SIH) 2026",
        role: "Team Leader — Team Sustainable",
        date: "September 2026",
        organization: "KBTCOE, Nashik",
        contribution:
          "Led cross-disciplinary 6-member team through problem framing, rooftop solar PV surveying, system layout design, and live pitch defense for the Solar EV Battery Swapping System.",
        learning:
          "System-level clean mobility integration, technical storytelling under jury questioning, and team execution.",
        featured: true,
      },
      {
        title: "MESA (Mechanical Engineering Students Association)",
        role: "Secretary",
        date: "September 2026 – Present",
        organization: "Department of Mechanical Engineering, KBTCOE",
        contribution:
          "Coordinate student communication, departmental technical sessions, and mechanical peer initiatives.",
        learning: "Departmental coordination, documentation discipline, and student community building.",
        featured: true,
      },
      {
        title: "Team Forge",
        role: "Operations & Logistics Lead",
        date: "June 2026 – October 2026",
        organization: "KBTCOE Engineering Team",
        contribution:
          "Managed team operations, scheduling, resource procurement, and competition logistics.",
        learning: "Operational planning and reliable execution under tight project deadlines.",
        featured: true,
      },
      {
        title: "SAE TIFAN & Team AGROWARRIORS",
        role: "Club Member",
        date: "2025 – Present",
        organization: "KBTCOE Automotive & Agricultural Engineering Clubs",
        contribution:
          "Participate in agricultural/automotive design discussions, subsystem ideation, and collaborative prototyping.",
        learning: "Practical mechanical subsystem packaging and student engineering teamwork.",
      },
      {
        title: "Daikin Global Student Poster Competition (REFCOLD India)",
        role: "Technical Presenter",
        date: "2026",
        organization: "Daikin & ISHRAE",
        contribution:
          "Authored and presented technical poster on 'Ozone-Safe Smart Refrigeration: Cooling the World, Protecting Its Shield'.",
        learning: "Synthesizing thermodynamic & refrigerant impact data into clear visual engineering communication.",
      },
      {
        title: "Industrial Field Visits (Thermal Power & Wind Energy)",
        role: "Mechanical Engineering Delegate",
        date: "2026",
        organization: "Eklahare Thermal Power Station (3×210 MW) & Jamgaon Wind Farm",
        contribution:
          "Inspected steam turbine halls, boiler structures, cooling towers, switchyards, and Suzlon wind turbine generator substations on site.",
        learning: "Translating classroom thermodynamics and power-plant theory into industrial scale hardware.",
      },
      {
        title: "Technical Hackathons, AIMA-INDEX & Campus Delegations",
        role: "Participant, Presenter & Volunteer",
        date: "2025 – 2026",
        organization: "AIMA-INDEX 2025, Hero Campus Challenge S10, SVC Hackathon 2026, Fusion 2K26",
        contribution:
          "Represented KBTCOE at AIMA-INDEX 2025 (including HAL aerospace pavilion), Hero Campus Challenge, SVC Tech Hackathon 2026, Vishwa Marathi Sammelan 2026, and Fusion Art Gallery volunteering.",
        learning: "Broad industrial exposure, rapid prototyping under hackathon timelines, and public representation.",
      },
    ] as ActivityEntry[],
    gallery: [
      {
        src: "/images/events/ishrae-kbtcoe-installation-poster.jpg",
        title: "ISHRAE Student Chapter 2026–27 Installation",
        caption: "ISHRAE Student Chapter | President-Elect Committee",
        date: "2026–27",
      },
      {
        src: "/images/events/ishrae-ai-hvacr-anchoring.jpg",
        title: "Anchoring AI in HVAC&R Technical Session",
        caption: "ISHRAE Student Chapter | AI in HVAC&R Anchoring",
        date: "Aug 2026",
      },
      {
        src: "/images/events/ishrae-certificate-felicitation.jpg",
        title: "ISHRAE Official Certificate Presentation",
        caption: "ISHRAE Nashik Chapter | Official Felicitation",
        date: "Aug 2026",
      },
      {
        src: "/images/events/ishrae-lamp-lighting.jpg",
        title: "ISHRAE Session Inaugural Lamp Lighting",
        caption: "ISHRAE Technical Seminar | Inaugural Ceremony",
        date: "Aug 2026",
      },
      {
        src: "/images/events/ishrae-ai-hvacr-group.jpg",
        title: "ISHRAE Chapter & Industry Dignitaries",
        caption: "ISHRAE Student Chapter | Technical Session Team",
        date: "Aug 2026",
      },
      {
        src: "/images/events/sih-pitch-presentation.jpg",
        title: "Smart India Hackathon 2026 Pitch",
        caption: "Smart India Hackathon | Team Sustainable Pitch",
        date: "Sep 2026",
      },
      {
        src: "/images/projects/sih-team-sustainable-banner.jpg",
        title: "Team Sustainable Official Squad",
        caption: "Smart India Hackathon | Team Sustainable",
        date: "Sep 2026",
      },
      {
        src: "/images/events/thermal-power-station-unit.jpg",
        title: "Thermal Power Station (3×210 MW) Visit",
        caption: "Thermal Power Station | Unit 3, 4 & 5 Industrial Visit",
        date: "2026",
      },
      {
        src: "/images/events/thermal-plant-safety-cohort.jpg",
        title: "Thermal Power Plant Safety Tour",
        caption: "KBTCOE Mechanical Cohort | Power Plant Visit",
        date: "2026",
      },
      {
        src: "/images/events/thermal-power-plant-collage.jpg",
        title: "Boiler, Turbine Hall & Switchyard",
        caption: "Thermal Power Facilities | Steam Turbines & Cooling Towers",
        date: "2026",
      },
      {
        src: "/images/events/wind-farm-visit-jamgaon.jpg",
        title: "Jamgaon Wind Power Farm Survey",
        caption: "Renewable Energy Visit | Jamgaon Wind Farm",
        date: "Oct 2026",
      },
      {
        src: "/images/events/suzlon-wind-turbine-field.jpg",
        title: "Suzlon Wind Turbine Field Study",
        caption: "Wind Energy Field Study | Jamgaon",
        date: "Oct 2026",
      },
      {
        src: "/images/events/wind-turbine-substation.jpg",
        title: "Wind Turbine Substation & Grid Link",
        caption: "Wind Power Transformer Substation",
        date: "Oct 2026",
      },
      {
        src: "/images/events/aima-index-exhibition.jpg",
        title: "AIMA-INDEX 2025 Industrial Exhibition",
        caption: "AIMA-INDEX 2025 | North Maharashtra Industrial Summit",
        date: "Nov 2025",
      },
      {
        src: "/images/events/hal-lca-tejas-exhibition.jpg",
        title: "HAL Aerospace Pavilion (LCA Tejas)",
        caption: "HAL Pavilion | AIMA-INDEX 2025 Exhibition",
        date: "Nov 2025",
      },
      {
        src: "/images/events/python-numpy-workshop.jpg",
        title: "Python & NumPy Classroom Session",
        caption: "Technical Computing & NumPy Workshop",
        date: "2026",
      },
      {
        src: "/images/events/mock-interview-session.jpg",
        title: "Formal Mock Placement Interview",
        caption: "Professional Readiness | Mock Interview Evaluation",
        date: "2026",
      },
      {
        src: "/images/events/ishrae-lectern-front.jpg",
        title: "Technical Seminar Address",
        caption: "ISHRAE Technical Seminar | Lectern Presentation",
        date: "2026",
      },
      {
        src: "/images/events/vishwa-marathi-nashik.jpg",
        title: "Vishwa Marathi Sammelan 2026",
        caption: "Vishwa Marathi Sammelan 2026 | KBTCOE Delegation",
        date: "Feb 2026",
      },
      {
        src: "/images/events/kbtcoe-sinnar-team.jpg",
        title: "KBTCOE Architectural Field Study",
        caption: "Departmental Field Study | Sinnar",
        date: "Feb 2026",
      },
    ] as GalleryPhoto[],
  },

  extracurricular: {
    highlights: [
      {
        title: "U-19 Girls State-Level Cricket",
        badge: "State Runner-Up (2nd Place) · 2024",
        period: "December 2024",
        detail:
          "Competed in the Maharashtra State-Level School Cricket Tournament (U-19 Girls) at Wardha, securing State Runner-Up (2nd Place) and Silver Medal.",
      },
      {
        title: "DSO Cricket Captain",
        badge: "District & Division Leadership",
        period: "2024 – 2025",
        detail:
          "Led school/junior college girls cricket squads in District Sports Office (DSO) competition fixtures, managing batting orders, field placements, and team cohesion.",
      },
      {
        title: "Collegiate Cricket Representation",
        badge: "KTHM College Team",
        period: "2023 – 2025",
        detail:
          "Represented K.T.H.M. College, Nashik across inter-collegiate tournaments and felicitated by MVP Samaj leadership in February 2025.",
      },
      {
        title: "Division-Level Athletics & Nashik MVP Marathon",
        badge: "Track & Endurance Sports",
        period: "2024 – 2026",
        detail:
          "Participated in Division-Level Track Athletics (Bib 2435) and completed the 15th State & 10th National Level Nashik MVP Marathon 2026 (Bib 3035, U/25 Girls).",
      },
    ],
    gallery: [
      {
        src: "/images/achievements/cricket-trophy-solo.jpg",
        title: "State Cricket Runner-Up Trophy & Medal",
        caption: "U-19 State Cricket Runner-Up | Trophy & Silver Medal",
        date: "2024",
      },
      {
        src: "/images/achievements/u19-cricket-team-trophy.png",
        title: "KTHM College U-19 State Cricket Team",
        caption: "U-19 State Cricket Runner-Up Team | KTHM College",
        date: "2024",
      },
      {
        src: "/images/achievements/u19-cricket-certificate-medal.png",
        title: "Maharashtra State Cricket Certificate & Medal",
        caption: "State-Level Runner-Up Certificate & Medal | Wardha",
        date: "Dec 2024",
      },
      {
        src: "/images/achievements/mvp-felicitation-award.png",
        title: "MVP Samaj State Achievement Felicitation",
        caption: "Felicitated by MVP Samaj Leadership",
        date: "Feb 2025",
      },
      {
        src: "/images/achievements/athletics-track-2435.jpg",
        title: "Division-Level Track & Athletics",
        caption: "Division-Level Athletics Track Competition | Bib 2435",
        date: "Athletics",
      },
      {
        src: "/images/achievements/mvp-marathon-finish.jpg",
        title: "15th State & 10th National MVP Marathon",
        caption: "Nashik MVP Marathon 2026 | Finisher Photo",
        date: "2026",
      },
      {
        src: "/images/achievements/mvp-marathon-medal-bib.jpg",
        title: "Nashik MVP Marathon Bib 3035 & Medal",
        caption: "Nashik MVP Marathon 2026 | Bib 3035 & Medal",
        date: "2026",
      },
    ] as GalleryPhoto[],
  },

  certifications: [
    {
      id: "asme-membership",
      title: "ASME Student Member",
      issuer: "American Society of Mechanical Engineers",
      category: "Mechanical Engineering",
      featured: true,
      date: "2026 – 2027",
      summary: "Official student member of the American Society of Mechanical Engineers (ASME).",
      fileUrl: "/certificates/asme-member-official.jpg",
    },
    {
      id: "cfd-coursera",
      title: "Computational Fluid Mechanics – Airflow Around a Spoiler",
      issuer: "Coursera",
      category: "Mechanical Engineering",
      featured: true,
      date: "26 Jun 2026",
      credentialId: "541ODAF6FDWO",
      summary: "Aerodynamic airflow simulation and CFD analysis around an automotive spoiler.",
      fileUrl: "/certificates/coursera-cfd.png",
      credentialUrl: "https://www.coursera.org/account/accomplishments/verify/541ODAF6FDWO",
    },
    {
      id: "ishrae-membership",
      title: "ISHRAE Nashik Chapter Student Membership",
      issuer: "ISHRAE",
      category: "Mechanical Engineering",
      featured: true,
      date: "Aug 2026 – Aug 2027",
      credentialId: "140487",
      summary: "Active student member of ISHRAE advancing HVAC&R technical engagement.",
      fileUrl: "/certificates/ishrae-membership.png",
    },
    {
      id: "kthm-chemiad-quiz",
      title: "Chemiad Quiz Competition (Second Place)",
      issuer: "KTHM College, Department of Chemistry (Jr.)",
      category: "Mechanical Engineering",
      date: "2024 – 2025",
      credentialId: "12177",
      summary: "Secured Second Place in the collegiate Chemiad Quiz Competition at KTHM College.",
      fileUrl: "/certificates/kthm-chemiad-quiz.png",
    },
    {
      id: "autocad-sourcecad",
      title: "AutoCAD Essentials Course for Complete Beginners",
      issuer: "SourceCAD",
      category: "CAD and Engineering Software",
      featured: true,
      date: "09 Dec 2026",
      summary: "2D CAD technical drafting, orthographic projection, and geometry workflows.",
      fileUrl: "/certificates/sourcecad-autocad.png",
    },
    {
      id: "matlab-onramp",
      title: "MATLAB Onramp",
      issuer: "MathWorks",
      category: "CAD and Engineering Software",
      featured: true,
      date: "02 Dec 2026",
      summary: "Matrix computation, engineering plotting, and numerical workflows in MATLAB.",
      fileUrl: "/certificates/mathworks-matlab.png",
    },
    {
      id: "solar-heatspring",
      title: "Introduction to Solar PV Design, Installation & Code",
      issuer: "HeatSpring",
      category: "Renewable Energy",
      featured: true,
      date: "03 Dec 2026",
      summary: "Solar photovoltaic system sizing, array installation, and clean energy fundamentals.",
      fileUrl: "/certificates/heatspring-solar.png",
    },
    {
      id: "yali-renewable",
      title: "Understanding Renewable Energy",
      issuer: "YALI Network",
      category: "Renewable Energy",
      date: "Dec 2026",
      summary: "Clean energy power transition and sustainable grid fundamentals.",
      fileUrl: "/certificates/yali-renewable.png",
    },
    {
      id: "aima-rise-2025",
      title: "AIMA-RISE Industrial Sustainability Initiative",
      issuer: "AIMA-INDEX 2025, Nashik",
      category: "Renewable Energy",
      date: "28–30 Nov 2025",
      summary: "Participant certificate at North Maharashtra's largest industrial sustainability exhibition.",
      fileUrl: "/certificates/aima-rise-2025.jpg",
    },
    {
      id: "python-iitb",
      title: "Python 3.4.3 Training (Score: 90.00%, 4 Credits)",
      issuer: "Spoken Tutorial · IIT Bombay & KBTCOE",
      category: "Programming",
      featured: true,
      date: "06 Mar 2026",
      credentialId: "4484120Q8E",
      summary: "Proctored online exam completed with 90.00% score and 4 credits under IIT Bombay.",
      fileUrl: "/certificates/iitb-python-spoken-tutorial.jpg",
    },
    {
      id: "oneroadmap-python",
      title: "Python Skill Certification Test",
      issuer: "One Roadmap",
      category: "Programming",
      date: "20 Jan 2026",
      credentialId: "CERT-52F1A373",
      summary: "Verified skill test completion in Python fundamentals and problem solving.",
      fileUrl: "/certificates/oneroadmap-python.jpg",
      credentialUrl: "https://oneroadmap.io/skills/python/certificate/CERT-52F1A373",
    },
    {
      id: "oneroadmap-css",
      title: "CSS Skill Certification Test",
      issuer: "One Roadmap",
      category: "Programming",
      date: "20 Jan 2026",
      credentialId: "CERT-A377649F",
      summary: "Verified skill certification in modern CSS layout and responsive styling.",
      fileUrl: "/certificates/oneroadmap-css.jpg",
      credentialUrl: "https://oneroadmap.io/skills/css/certificate/CERT-A377649F",
    },
    {
      id: "letsupgrade-python",
      title: "Python 3-Day Intensive Bootcamp",
      issuer: "LetsUpgrade · NSDC · ITM Edutech · GDG MAD",
      category: "Programming",
      date: "19–21 Mar 2026",
      credentialId: "LUEPYTMAR1261",
      summary: "Hands-on 3-day Python coding bootcamp certified with NSDC and GDG MAD.",
      fileUrl: "/certificates/letsupgrade-python-bootcamp.jpg",
    },
    {
      id: "letsupgrade-dsa-cpp",
      title: "DSA with C++ 3-Day Bootcamp",
      issuer: "LetsUpgrade · NSDC · ITM Edutech · GDG MAD",
      category: "Programming",
      date: "16–18 Mar 2026",
      credentialId: "LUEDSAMAR12697",
      summary: "Intensive Data Structures & Algorithms bootcamp in C++.",
      fileUrl: "/certificates/letsupgrade-dsa-cpp.jpg",
    },
    {
      id: "genai-simplilearn",
      title: "SkillQuest – Generative AI Literacy",
      issuer: "Simplilearn SkillUp",
      category: "AI and Technology",
      featured: true,
      date: "22 Nov 2026",
      credentialId: "56497769",
      summary: "Generative AI foundations, LLM capabilities, and prompt applications.",
      fileUrl: "/certificates/simplilearn-genai.png",
    },
    {
      id: "hp-life-ai",
      title: "AI for Business Professionals",
      issuer: "HP LIFE · HP Foundation",
      category: "AI and Technology",
      date: "13 Feb 2026",
      credentialId: "6e54a3e6-1371-4459-811b-bffc2a9ae876",
      summary: "Crafting structured prompts and applying ethical AI workflows professionally.",
      fileUrl: "/certificates/hp-life-ai-business.jpg",
    },
    {
      id: "av-autogen",
      title: "Building Agent using AutoGen",
      issuer: "Analytics Vidhya",
      category: "AI and Technology",
      date: "17 Feb 2026",
      summary: "Multi-agent conversational AI workflows built with AutoGen.",
      fileUrl: "/certificates/analytics-vidhya-autogen.png",
    },
    {
      id: "av-prompt-llm",
      title: "Building LLM Applications using Prompt Engineering",
      issuer: "Analytics Vidhya",
      category: "AI and Technology",
      date: "19 Feb 2026",
      summary: "Designing structured LLM applications through disciplined prompting.",
      fileUrl: "/certificates/analytics-vidhya-prompt-llm.jpg",
    },
    {
      id: "av-notebooklm",
      title: "NotebookLM Essentials to Pro: Complete Practical Guide",
      issuer: "Analytics Vidhya",
      category: "AI and Technology",
      date: "17 Feb 2026",
      summary: "AI research synthesis and technical document grounding using NotebookLM.",
      fileUrl: "/certificates/analytics-vidhya-notebooklm.jpg",
    },
    {
      id: "av-resume-ai",
      title: "Build Your 2025 Winning Data Science Resume with AI",
      issuer: "Analytics Vidhya",
      category: "AI and Technology",
      date: "17 Feb 2026",
      summary: "AI-guided technical resume structuring and competency framing.",
      fileUrl: "/certificates/analytics-vidhya-resume-ai.jpg",
    },
    {
      id: "google-cloud-genai",
      title: "Google Cloud Generative AI",
      issuer: "Google Cloud",
      category: "AI and Technology",
      summary: "Google Cloud Generative AI Studio badge verified on Google Developer Profile.",
      credentialUrl: "https://g.dev/siddhi29patil",
    },
    {
      id: "agentic-ai",
      title: "Foundation of Agentic AI",
      issuer: "GitHub",
      category: "AI and Technology",
      summary: "Foundational coursework on agentic AI systems and developer tooling.",
    },
    {
      id: "hero-campus-challenge",
      title: "Hero Campus Challenge Season 10",
      issuer: "Hero MotoCorp Limited · Unstop",
      category: "Professional Development",
      date: "2026",
      summary: "Participated in Hero MotoCorp's national automotive mobility campus challenge.",
      fileUrl: "/certificates/hero-campus-challenge-s10.jpg",
    },
    {
      id: "unstop-startup",
      title: "eDC's Startup Clinic 4.0",
      issuer: "IIT Delhi · Unstop",
      category: "Professional Development",
      date: "26 Feb 2026",
      credentialId: "bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
      summary: "Entrepreneurship and startup evaluation participation organised by IIT Delhi.",
      fileUrl: "/certificates/unstop-startup.png",
      credentialUrl:
        "https://unstop.com/certificate-preview/bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
    },
    {
      id: "svc-hackathon-2026",
      title: "SVC Tech Hackathon 2026",
      issuer: "Strategic Vision Coder Tech AI Solutions Pvt. Ltd.",
      category: "Professional Development",
      date: "13–14 Dec 2026",
      summary: "Competed in applied AI/ML & Generative AI innovation challenge.",
      fileUrl: "/certificates/svc-tech-hackathon-2026.jpg",
    },
    {
      id: "yali-management",
      title: "Management Strategies for People and Resources",
      issuer: "YALI Network · U.S. Department of State",
      category: "Professional Development",
      summary: "Leadership training in team coordination, resource planning, and organizational goals.",
      fileUrl: "/certificates/yali-management-strategies.jpg",
    },
    {
      id: "kbtcoe-fusion",
      title: "Fusion 2K26 Art Gallery Appreciation",
      issuer: "MVPS's KBTCOE, Nashik",
      category: "Professional Development",
      date: "2026",
      summary: "Certificate of Appreciation for active volunteering and teamwork in Fusion 2K26.",
      fileUrl: "/certificates/kbtcoe-fusion-2k26.jpg",
    },
    {
      id: "technohacks-ethical-hacking",
      title: "1-Week Ethical Hacking Industrial Training",
      issuer: "TechnoHacks Solutions Pvt. Ltd.",
      category: "Professional Development",
      date: "06 Nov 2025",
      summary: "Completed 1-week industrial training in cybersecurity & ethical hacking fundamentals.",
      fileUrl: "/certificates/technohacks-ethical-hacking.jpg",
    },
    {
      id: "deloitte-job-sim",
      title: "Deloitte Cybersecurity & Data Analytics Job Simulations",
      issuer: "Deloitte",
      category: "Professional Development",
      summary: "Completed Deloitte practical job simulations in cybersecurity and data analytics.",
    },
    {
      id: "aws-sim",
      title: "AWS Job Simulation",
      issuer: "Amazon Web Services",
      category: "Professional Development",
      summary: "Applied cloud architecture simulation exercises.",
    },
  ] as CertificationItem[],

  education: [
    {
      degree: "B.Tech, Mechanical Engineering",
      institution:
        "M. V. P's Karmaveer Adv. Baburao Ganpatrao Thakare College of Engineering (KBTCOE), Nashik",
      university: "Savitribai Phule Pune University (SPPU)",
      period: "2025 – 2029 (Second Year Pursuing)",
      score: "First-Year CGPA: 9.05 / 10 (Sem I: 8.86 · Sem II: 9.23)",
      focus: [
        "Engineering Mechanics & Thermodynamics",
        "AutoCAD 2D/3D & CAD/CAM",
        "HVAC&R & Renewable Energy",
        "Manufacturing Fundamentals",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC – 12th, PCM & Electronics)",
      institution: "K.T.H.M. College, Nashik",
      period: "2023 – 2025",
      focus: ["Physics, Chemistry, Mathematics & Electronics", "Chemiad Quiz (2nd Place)"],
    },
    {
      degree: "Secondary School Certificate (SSC – 10th)",
      institution: "Shining Star Academy, Nashik",
      period: "Completed",
      focus: ["Secondary Mathematics & Science Foundation"],
    },
  ] as EducationItem[],
};
