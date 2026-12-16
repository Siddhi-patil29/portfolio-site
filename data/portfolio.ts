export type SkillLevel = "Beginner" | "Learning" | "Experienced";

export interface SkillSpecimen {
  id:
    | "mechanical"
    | "automotive"
    | "cadcam"
    | "autocad"
    | "hvacr"
    | "c-prog"
    | "python"
    | "genai"
    | "prompt-eng";
  name: string;
  level: SkillLevel;
  category: string;
  learned: string;
  tools: string[];
  application: string;
}

export interface FeaturedProject {
  id:
    | "engineerready-ai"
    | "solar-ev-station"
    | "copycraft-ai"
    | "nashik-climatecare"
    | "ugc-adcraft-ai"
    | "gesture-control"
    | "arduino-clothesline"
    | "energy-guard";
  indexLabel: string;
  category: string;
  title: string;
  subtitle: string;
  badge: string;
  image?: string;
  imageAlt?: string;
  previewKind?: "seo" | "ugc" | "vision" | "arduino" | "energy";
  objective: string;
  problemStatement: string;
  proposedSolution?: string;
  highlights: string[];
  technologies: string[];
  contribution: string;
  keyLearning: string;
  liveUrl?: string;
  repoUrl?: string;
  note?: string;
}

export interface RepoProject {
  title: string;
  tag: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  date?: string;
  credentialId?: string;
  summary: string;
  credentialUrl?: string;
  fileUrl?: string;
}

export interface MediaPhoto {
  title: string;
  caption: string;
  src: string;
}

export interface LeadershipRole {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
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
    heroIntro:
      "Second-year Mechanical Engineering student at KBTCOE, Nashik, bridging mechanical design, automotive engineering, HVAC&R systems, CAD/CAM and emerging AI technologies with disciplined leadership.",
    email: "patilsiddhi168@gmail.com",
    phone: "+91 81800 92764",
    location: "Nashik, Maharashtra, India",
    github: "https://github.com/Siddhi-patil29",
    linkedin: "https://www.linkedin.com/in/siddhi-patil29",
    linkedinAlt: "https://www.linkedin.com/in/siddhi-p-6a47b2344",
    googleDev: "https://g.dev/siddhi29patil",
    portfolioUrl: "https://siddhipatilportfolio.vercel.app/",
    profileImage: "/profile.jpg",
    resumeUrl: "/resume.pdf",
  },

  about: {
    summary:
      "I am a second-year B.Tech Mechanical Engineering student at KBTCOE, Nashik (Savitribai Phule Pune University, 2025–2029) with a 9.05 first-year CGPA (Sem I SGPA: 8.86, Sem II SGPA: 9.23). My engineering journey combines core mechanical design, automotive R&D curiosity, and HVAC&R leadership with hands-on software, MATLAB, Arduino automation, and generative AI projects.",
    pillars: [
      {
        label: "Mechanical Engineering",
        detail:
          "Strong grounding in thermodynamics, fluid mechanics, engineering mechanics, and manufacturing fundamentals at KBTCOE, Nashik.",
      },
      {
        label: "Automotive Engineering & R&D",
        detail:
          "Active member of SAE TIFAN and Team AGROWARRIORS interested in vehicle systems, solar EV battery swapping, and mechanical innovation.",
      },
      {
        label: "CAD/CAM & AutoCAD",
        detail:
          "Completed AutoCAD Essential Course (SourceCAD) and developing 2D/3D drafting workflows toward precision component modeling.",
      },
      {
        label: "HVAC&R Leadership",
        detail:
          "President-Elect of ISHRAE Student Chapter at KBTCOE (2026–27) and REFCOLD India Daikin Poster presenter on Ozone-Safe Smart Refrigeration.",
      },
      {
        label: "Programming & AI Exposure",
        detail:
          "Trained in C/C++, Python (IIT Bombay), and MATLAB Onramp, building full-stack and prompt-engineered AI applications on GitHub.",
      },
      {
        label: "Teamwork & Discipline",
        detail:
          "Shaped by serving as MESA Secretary, Team Forge Operations Lead, SIH 2026 Team Leader, and representing the state in U-19 Girls Cricket.",
      },
    ],
  },

  skills: [
    {
      id: "mechanical",
      name: "Mechanical Engineering",
      level: "Learning",
      category: "Core Engineering",
      learned:
        "Thermodynamics, computational fluid mechanics, engineering mechanics, manufacturing fundamentals, solar PV, and MATLAB modeling.",
      tools: ["Thermodynamics", "Computational Fluid Mechanics", "MATLAB", "Solar PV"],
      application:
        "Leading Team Sustainable for the Solar-Powered EV Battery Swapping Station (SIH 2026) and Arduino hardware prototypes.",
    },
    {
      id: "automotive",
      name: "Automotive Engineering",
      level: "Learning",
      category: "Mobility & Vehicle Systems",
      learned:
        "Vehicle subsystem fundamentals, EV 2W/3W battery swapping concepts, and team-based agricultural/automotive design workflows.",
      tools: ["SAE TIFAN", "Team AGROWARRIORS", "EV Battery Systems"],
      application:
        "Collaborating on mechanical design projects in SAE TIFAN / Team AGROWARRIORS and EV energy-swapping architecture.",
    },
    {
      id: "cadcam",
      name: "CAD/CAM",
      level: "Learning",
      category: "Design & Manufacturing",
      learned:
        "Engineering design principles, tolerances, orthographic layouts, and aligning part geometry with manufacturing processes.",
      tools: ["CAD Fundamentals", "Engineering Graphics", "Manufacturing Fundamentals"],
      application:
        "Applying mechanical drawing and part-design standards in coursework and SAE team projects.",
    },
    {
      id: "autocad",
      name: "AutoCAD 2D & 3D",
      level: "Learning",
      category: "Engineering Drafting",
      learned:
        "2D technical drafting, dimensioning, orthographic projections, and foundational 3D mechanical modeling.",
      tools: ["AutoCAD", "SourceCAD Essential Course", "2D/3D Drafting"],
      application:
        "Completed AutoCAD Essential Course (SourceCAD) and drafting clean mechanical component layouts.",
    },
    {
      id: "hvacr",
      name: "HVAC&R",
      level: "Learning",
      category: "Thermal & Refrigeration",
      learned:
        "Heating, ventilation, air-conditioning, ozone-safe smart refrigeration cycles, and energy-conscious thermal design.",
      tools: ["ISHRAE Chapter", "Daikin Poster Competition", "HVAC Content Strategy"],
      application:
        "President-Elect at ISHRAE KBTCOE (2026–27) and presenter at Daikin Global Student Poster Competition 2026 (REFCOLD India).",
    },
    {
      id: "c-prog",
      name: "C Programming",
      level: "Experienced",
      category: "Core Programming",
      learned:
        "Structured programming, control flow, arrays, pointers, functions, and embedded C/C++ logic.",
      tools: ["C", "C++", "Arduino IDE"],
      application:
        "Completed C/C++ Internship at Cognifyz Technologies and programmed microcontroller logic for hardware automation.",
    },
    {
      id: "python",
      name: "Python",
      level: "Experienced",
      category: "Programming & Vision",
      learned:
        "Modular Python scripting, algorithmic problem solving, and webcam computer-vision pipelines.",
      tools: ["Python (IIT Bombay)", "OpenCV", "MediaPipe", "PyAutoGUI"],
      application:
        "Completed IIT Bombay Python training and built OpenCV + MediaPipe hand-gesture and eye-blink Windows control.",
    },
    {
      id: "genai",
      name: "Generative AI",
      level: "Learning",
      category: "AI Technology",
      learned:
        "Agentic AI foundations, LLM API integration, Google Cloud Generative AI Studio, and AI automation workflows.",
      tools: ["Google Gemini API", "Google Cloud GenAI", "Simplilearn GenAI"],
      application:
        "Integrated Gemini AI into CopyCraft AI, EngineerReady AI, and TXON AI automation internship tasks.",
    },
    {
      id: "prompt-eng",
      name: "Prompt Engineering",
      level: "Experienced",
      category: "Applied AI Systems",
      learned:
        "Structured system prompts, multi-stage content generation, UGC ad scripting, and SEO keyword clustering.",
      tools: ["Prompt Frameworks", "Synthesia AI", "SEO Content Systems"],
      application:
        "Delivered three complete Future Interns projects: CopyCraft AI, UGC AdCraft AI, and Nashik ClimateCare SEO.",
    },
  ] as SkillSpecimen[],

  featuredProjects: [
    {
      id: "engineerready-ai",
      indexLabel: "01",
      category: "LIVE PLATFORM · CAREER & PLACEMENT AI",
      title: "EngineerReady AI",
      subtitle: "AI Career & Placement Readiness Platform",
      badge: "Live Web Application",
      image: "/images/projects/engineerready-ai.png",
      imageAlt: "EngineerReady AI live web application landing page screenshot",
      objective:
        "Empower engineering students across Mechanical, CSE/IT, AI & DS, ECE, Electrical, Civil, and Chemical branches to prepare systematically for placements.",
      problemStatement:
        "Engineering students across core and software branches struggle to track branch-specific technical readiness, resume gaps, and mock interview practice in one place.",
      highlights: [
        "AI Resume Analyzer",
        "Mock Interview Preparation",
        "Career Recommendation",
        "Personalized Learning Paths",
        "Student Performance Prediction",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      contribution:
        "Architected and deployed the full-stack Next.js application with Supabase authentication, student profile persistence, and interactive placement-readiness workflows.",
      keyLearning:
        "Structuring multi-branch full-stack state with Supabase Auth and deploying responsive TypeScript applications under production build checks.",
      liveUrl: "https://engineerready-ai.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/EngineerReady-AI",
    },
    {
      id: "solar-ev-station",
      indexLabel: "02",
      category: "SIH 2026 · CLEAN MOBILITY & MECHANICAL LAYOUT",
      title: "Solar EV Battery Swapping System — SIH 2026",
      subtitle: "Smart India Hackathon (SIH) 2026 · Team Sustainable",
      badge: "SIH 2026 Team Leader Project",
      image: "/images/projects/solar-ev-swapping.jpg",
      imageAlt: "Solar-powered EV battery swapping station architectural concept render",
      objective:
        "Design a solar-assisted EV charging and battery swapping station tailored for electric two-wheelers and three-wheelers.",
      problemStatement:
        "Electric two- and three-wheeler riders face long charging wait times and heavy reliance on grid electricity, creating bottlenecks in daily mobility.",
      proposedSolution:
        "Combine solar PV generation with modular battery energy storage and dedicated swapping compartments so depleted packs can be exchanged rapidly while standby packs recharge from solar power.",
      highlights: [
        "Led Team Sustainable for Smart India Hackathon (SIH) 2026",
        "Tilted solar PV array paired with local battery energy storage",
        "Modular battery swapping bays for 2W/3W EV packs",
        "Grid-independence & charging-efficiency focused energy management concept",
      ],
      technologies: [
        "Solar PV Design",
        "Battery Energy Storage",
        "EV Charging Systems",
        "Mechanical Layout Design",
      ],
      contribution:
        "Team Leader (Siddhi Patil) driving system conceptualization, solar-storage sizing, and modular station mechanical architecture with Team Sustainable.",
      keyLearning:
        "Integrating clean solar power conversion with practical mechanical bay ergonomics and battery thermal/swapping workflow constraints.",
      note: "Smart India Hackathon (SIH) 2026 engineering concept project.",
    },
    {
      id: "copycraft-ai",
      indexLabel: "03",
      category: "LIVE SAAS · PROMPT ENGINEERING & R3F",
      title: "CopyCraft AI",
      subtitle: "Future Interns Prompt Engineering Task 01",
      badge: "Live SaaS Application",
      image: "/images/projects/copycraft-ai.png",
      imageAlt: "CopyCraft AI live deployed application screenshot",
      objective:
        "Generate tailored website copy, headlines, and brand messaging from structured business prompts in a modern interactive studio.",
      problemStatement:
        "Early-stage founders and teams spend hours drafting consistent landing-page copy and positioning statements across multiple brand formats.",
      highlights: [
        "Brand-voice & website copy generation via Google Gemini API",
        "Interactive 3D scene built with React Three Fiber & Drei",
        "Serverless backend routes deployed on Vercel",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Three.js / R3F",
        "Google Gemini API",
      ],
      contribution:
        "Built during the Future Interns Prompt Engineering Internship (`FUTURE_PE_01`), integrating Gemini AI serverless functions with a responsive TypeScript frontend.",
      keyLearning:
        "Combining structured prompt templates with interactive Three.js visuals and low-latency serverless API endpoints.",
      liveUrl: "https://future-pe-01-sepia.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_01",
    },
    {
      id: "nashik-climatecare",
      indexLabel: "04",
      category: "HVAC&R DOMAIN · LOCAL SEO ARCHITECTURE",
      title: "Nashik ClimateCare SEO Project",
      subtitle: "Future Interns Prompt Engineering Task 03 · HVAC&R Domain",
      badge: "Prompt Engineering & HVAC SEO",
      previewKind: "seo",
      objective:
        "Reusable prompt-engineering system for planning and producing SEO-focused blog clusters for an HVAC & Air Conditioning service concept in Nashik.",
      problemStatement:
        "Regional HVAC&R service businesses lack structured technical content clusters connecting cooling maintenance pain points with local search intent.",
      highlights: [
        "HVAC service content strategy",
        "Local SEO targeting Nashik, Maharashtra",
        "Structured keyword clustering",
        "Editorial content planning system",
      ],
      technologies: [
        "Prompt Engineering",
        "Local SEO",
        "Keyword Clustering",
        "HVAC&R Domain Knowledge",
      ],
      contribution:
        "Authored reusable prompt workflows and complete HVAC content cluster documentation combining mechanical HVAC&R awareness with local SEO strategy.",
      keyLearning:
        "Bridging real HVAC&R technical terminology (chiller maintenance, IAQ, seasonal servicing) with repeatable AI editorial systems.",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_03",
      note: "Concept demonstration repository for Future Interns Task 03.",
    },
    {
      id: "ugc-adcraft-ai",
      indexLabel: "05",
      category: "AI CAMPAIGN PIPELINE · SYNTHESIA WORKFLOW",
      title: "UGC AdCraft AI",
      subtitle: "Future Interns Task 02 · boAt Airdopes 141 Gen 2",
      badge: "Prompt Engineering Campaign",
      previewKind: "ugc",
      objective:
        "AI-powered UGC advertising pipeline producing ad hooks, video scripts, Instagram captions, CTAs, hashtag clusters, and an AI-presenter video.",
      problemStatement:
        "Consumer electronics campaigns require rapid iteration across multiple ad hooks, scripts, and platform-native formats while maintaining product accuracy.",
      highlights: [
        "Structured multi-variant hook & script generation",
        "AI-presenter video production using Synthesia workflow",
        "Audience CTA & Instagram SEO asset kit",
      ],
      technologies: [
        "Prompt Engineering",
        "Synthesia AI",
        "Campaign Copywriting",
      ],
      contribution:
        "Designed the complete prompt architecture, script deliverables, and AI presenter campaign pipeline in `FUTURE_PE_02`.",
      keyLearning:
        "Controlling tone, pacing, and product spec adherence across chained generative text and AI-video tools.",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_02",
    },
    {
      id: "gesture-control",
      indexLabel: "06",
      category: "COMPUTER VISION · HUMAN-MACHINE INTERFACE",
      title: "OpenCV + MediaPipe Gesture Control",
      subtitle: "Real-Time Touchless Windows Input Controller",
      badge: "Python & Vision Project",
      previewKind: "vision",
      objective:
        "Webcam-based touchless controller tracking hand and facial landmarks for cursor movement, display brightness adjustment, and eye-blink magnifier toggle.",
      problemStatement:
        "Hands-busy lab or workshop environments make physical keyboard and mouse interaction inconvenient when quick OS adjustments are needed.",
      highlights: [
        "Dual-hand tracking (cursor control + brightness control)",
        "Facial eye-blink detection for accessibility zoom toggle",
        "Low-latency webcam landmark pipeline",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      contribution:
        "Developed the Python computer-vision tracking loop mapping normalized hand distances and eye-aspect ratios directly to Windows OS actions.",
      keyLearning:
        "Filtering noisy landmark coordinates into smooth, debounced physical actuation thresholds.",
      repoUrl: "https://github.com/Siddhi-patil29/Gesture_Control",
    },
    {
      id: "arduino-clothesline",
      indexLabel: "07",
      category: "MECHATRONICS · EMBEDDED AUTOMATION",
      title: "Arduino Automatic Clothesline System",
      subtitle: "Rain-Sensing Embedded Hardware Prototype",
      badge: "Mechatronics Prototype",
      previewKind: "arduino",
      objective:
        "Arduino-controlled mechatronic assembly using a rain-drop sensor module and linear actuator to retract outdoor clotheslines under shelter automatically.",
      problemStatement:
        "Sudden monsoon showers damage drying laundry when households are away, requiring an autonomous mechanical retraction response.",
      highlights: [
        "Analog/digital rain-sensor threshold monitoring",
        "Bidirectional motor/actuator control with limit safety",
        "Low-power embedded C++ control loop",
      ],
      technologies: ["Arduino", "C++", "Rain Sensor", "Linear Actuator"],
      contribution:
        "Designed the embedded C++ state logic, sensor debouncing thresholds, and electro-mechanical actuation sequence.",
      keyLearning:
        "Pairing environmental sensors with deterministic actuator travel limits and reliable embedded state transitions.",
    },
    {
      id: "energy-guard",
      indexLabel: "08",
      category: "SUSTAINABILITY · CONSUMPTION ANALYTICS",
      title: "Energy Guard",
      subtitle: "12-Month Electricity Wastage & Solar Advisory Tool",
      badge: "Clean Energy Web Tool",
      previewKind: "energy",
      objective:
        "Web-based energy monitoring tool that analyzes 12 months of electricity billing/usage to detect wastage, idle baseload, and solar PV transition viability.",
      problemStatement:
        "Domestic and small-facility electricity users rarely see seasonal wastage spikes or clear payback triggers for rooftop solar adoption.",
      highlights: [
        "12-month usage trend & wastage diagnostics",
        "Idle-load anomaly flagging",
        "Solar PV adoption recommendation logic",
      ],
      technologies: ["HTML", "CSS", "JavaScript", "Energy Analytics"],
      contribution:
        "Implemented the frontend analytics interface, monthly load comparison logic, and solar feasibility recommendations.",
      keyLearning:
        "Translating raw kilowatt-hour trends into actionable energy-conservation and solar sizing insights.",
      repoUrl: "https://github.com/Siddhi-patil29/Energy-Guard",
    },
  ] as FeaturedProject[],

  additionalProjects: [
    {
      title: "Ozone-Safe Smart Refrigeration (Daikin Poster 2026)",
      tag: "REFCOLD India · Daikin Global Competition",
      description:
        "Presented \"Ozone-Safe Smart Refrigeration: Cooling the World, Protecting Its Shield\" at the Daikin Global Student Poster Competition 2026.",
      technologies: ["HVAC&R", "Low-GWP Refrigerants", "Thermal Engineering"],
    },
  ] as RepoProject[],

  cricket: {
    heading: "State-Level Cricket & Sports Achievements",
    highlights: [
      {
        title: "U-19 State-Level Girls Cricket",
        badge: "State Runner-Up (2nd Place) · 2024",
        detail:
          "Represented the state in Under-19 Girls Cricket competition, finishing as State Runners-Up (2nd Place) in 2024.",
      },
      {
        title: "KTHM College Cricket & Sports",
        badge: "Collegiate Sports Representation",
        detail:
          "Represented KTHM College in competitive cricket and sports tournaments alongside HSC Science academics.",
      },
      {
        title: "Division-Level Athletics Participant",
        badge: "Track & Field",
        detail:
          "Competed at the division level in athletics alongside competitive state-level cricket.",
      },
      {
        title: "SIH 2026, Daikin Poster & Hackathons",
        badge: "Competitions & Presentations",
        detail:
          "Led Team Sustainable in Smart India Hackathon (SIH) 2026, presented at Daikin Global Student Poster Competition 2026, and competed in 3 automation hackathons.",
      },
    ],
    photos: [
      {
        title: "U-19 State Cricket Team & Trophy | KTHM College",
        caption: "Representing KTHM College Nashik with the State Runner-Up Trophy & faculty",
        src: "/images/achievements/u19-cricket-team-trophy.png",
      },
      {
        title: "Maharashtra State-Level Cricket Certificate & Silver Medal",
        caption: "Under-19 Girls State School Cricket Competition 2024–25 · Runner-Up (Wardha)",
        src: "/images/achievements/u19-cricket-certificate-medal.png",
      },
      {
        title: "Felicitation by Hon. General Secretary Adv. Nitin Baburao Thakare",
        caption: "Awarded on stage by MVP Samaj leadership (Feb 2025) for state-level achievement",
        src: "/images/achievements/mvp-felicitation-award.png",
      },
    ] as MediaPhoto[],
  },

  leadership: {
    primaryRole: {
      title: "President-Elect",
      organization: "ISHRAE Student Chapter, KBTCOE (2026–27)",
      fullOrg: "Indian Society of Heating, Refrigerating and Air-Conditioning Engineers",
      summary:
        "Appointed President-Elect to lead the ISHRAE Student Chapter at KBTCOE Nashik, advancing HVAC&R technical exposure, workshops, student engagement, and industry interaction.",
      responsibilities: [
        "Leading chapter planning & HVAC&R technical workshops",
        "Organizing guest lectures and engineering awareness events",
        "Driving student participation in national competitions (REFCOLD / Daikin)",
        "Coordinating teams and networking with HVAC&R industry professionals",
      ],
    },
    otherRoles: [
      {
        role: "Secretary (MESA)",
        organization: "KBTCOE, Nashik (Mechanical Engineering Students Association)",
        period: "Sep 2026 – Present",
        highlights: [
          "Coordinate communication, technical sessions, and student association initiatives.",
        ],
      },
      {
        role: "Operation & Logistic Lead",
        organization: "Team Forge · KBTCOE",
        period: "Jun 2026 – Oct 2026",
        highlights: [
          "Managed team operations, scheduling, and event logistics.",
        ],
      },
      {
        role: "Team Leader — Team Sustainable (SIH 2026)",
        organization: "Smart India Hackathon 2026 · KBTCOE",
        period: "2026",
        highlights: [
          "Led cross-disciplinary engineering ideation and architecture for the Solar EV Battery Swapping System.",
        ],
      },
      {
        role: "Club Member",
        organization: "SAE TIFAN & Team AGROWARRIORS · KBTCOE",
        period: "Engineering Teams",
        highlights: [
          "Collaborate on mechanical design and team innovation projects in automotive and agricultural engineering.",
        ],
      },
    ] as LeadershipRole[],
    photos: [
      {
        title: "Anchoring | ISHRAE Nashik Chapter",
        caption: "Representing ISHRAE Nashik Chapter at KBTCOE technical seminar",
        src: "/images/events/ishrae-anchoring.png",
      },
      {
        title: "ISHRAE Nashik Chapter Seminar",
        caption: "Chapter members, faculty & HVAC&R industry guests in Nashik",
        src: "/images/events/ishrae-event.png",
      },
      {
        title: "Team Sustainable | Smart India Hackathon 2026",
        caption: "Team Leader with Team Sustainable for Solar EV Battery Swapping Station",
        src: "/images/events/sih-team-sustainable.png",
      },
    ] as MediaPhoto[],
  },

  certifications: [
    {
      id: "cfd-coursera",
      title: "Computational Fluid Mechanics – Airflow Around a Spoiler",
      issuer: "Coursera",
      category: "Mechanical & Fluid Systems",
      date: "Jun 2026",
      credentialId: "541ODAF6FDWO",
      summary:
        "Coursework covering computational fluid mechanics and aerodynamic airflow analysis around a spoiler.",
      fileUrl: "/certificates/coursera-cfd.png",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/verify/541ODAF6FDWO",
    },
    {
      id: "unstop-startup",
      title: "eDC's Startup Clinic 4.0",
      issuer: "Unstop · IIT Delhi",
      category: "Entrepreneurship",
      date: "Feb 2026",
      credentialId: "bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
      summary:
        "Certificate of Participation in eDC's Startup Clinic 4.0 organised by IIT Delhi.",
      fileUrl: "/certificates/unstop-startup.png",
      credentialUrl:
        "https://unstop.com/certificate-preview/bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
    },
    {
      id: "autocad-sourcecad",
      title: "AutoCAD Essential Course for Complete Beginners",
      issuer: "SourceCAD",
      category: "CAD Drafting",
      date: "Dec 2026",
      summary:
        "Foundational 2D CAD drawing, drafting tools, and mechanical geometry skills.",
      fileUrl: "/certificates/sourcecad-autocad.png",
    },
    {
      id: "ishrae-membership",
      title: "ISHRAE Nashik Chapter Student Membership",
      issuer: "ISHRAE",
      category: "Professional Membership",
      date: "Aug 2026 – Aug 2027",
      credentialId: "140487",
      summary:
        "Active student member of the Indian Society of Heating, Refrigerating and Air-Conditioning Engineers.",
      fileUrl: "/certificates/ishrae-membership.png",
    },
    {
      id: "kthm-chemiad-quiz",
      title: "Chemiad Quiz Competition (Stood Second)",
      issuer: "KTHM College, Department of Chemistry (Jr.)",
      category: "Academic Competition",
      date: "2024 – 2025",
      credentialId: "12177",
      summary:
        "Secured Second Place in the college-level Chemiad Quiz Competition organized by the Department of Junior Chemistry, KTHM College, Nashik.",
      fileUrl: "/certificates/kthm-chemiad-quiz.png",
    },
    {
      id: "google-cloud-genai",
      title: "Google Cloud Generative AI",
      issuer: "Google Cloud",
      category: "Generative AI",
      summary:
        "Verified completion in Introduction to Generative AI Studio and cloud-based AI models.",
      credentialUrl: "https://g.dev/siddhi29patil",
    },
    {
      id: "solar-heatspring",
      title: "Introduction to Solar PV Design, Installation & Code",
      issuer: "HeatSpring",
      category: "Renewable Energy",
      date: "Dec 2026",
      summary:
        "Principles of solar PV energy conversion, installation fundamentals, and clean energy systems.",
      fileUrl: "/certificates/heatspring-solar.png",
    },
    {
      id: "yali-renewable",
      title: "Understanding Renewable Energy",
      issuer: "YALI Network Abuja",
      category: "Renewable Energy",
      date: "Dec 2026",
      summary:
        "Sustainable energy systems and renewable power integration fundamentals.",
      fileUrl: "/certificates/yali-renewable.png",
    },
    {
      id: "matlab-onramp",
      title: "MATLAB Onramp",
      issuer: "MathWorks",
      category: "Engineering Computing",
      date: "Dec 2026",
      summary:
        "Hands-on MATLAB fundamentals for engineering computation, matrices, and data plotting.",
      fileUrl: "/certificates/mathworks-matlab.png",
    },
    {
      id: "genai-simplilearn",
      title: "Generative AI Literacy",
      issuer: "Simplilearn",
      category: "Generative AI",
      date: "Nov 2026",
      credentialId: "56497769",
      summary:
        "Core generative AI capabilities, prompting workflows, and real-world applications.",
      fileUrl: "/certificates/simplilearn-genai.png",
    },
    {
      id: "asme-membership",
      title: "ASME Student Member",
      issuer: "American Society of Mechanical Engineers",
      category: "Professional Membership",
      date: "Apr 2026 – Apr 2027",
      summary:
        "Member of the American Society of Mechanical Engineers (ASME).",
      fileUrl: "/certificates/asme-membership.png",
    },
    {
      id: "python-iitb",
      title: "Introduction to Programming Using Python",
      issuer: "Indian Institute of Technology, Bombay",
      category: "Programming",
      date: "Mar 2026",
      summary:
        "Python programming foundations completed under IIT Bombay curriculum.",
    },
    {
      id: "agentic-ai",
      title: "Foundation of Agentic AI",
      issuer: "GitHub",
      category: "AI & Agents",
      summary:
        "Foundational training covering agentic AI concepts, tool-using workflows, and modern AI developer practices.",
    },
    {
      id: "deloitte-job-sim",
      title: "Deloitte Cybersecurity & Data Analytics Job Simulations",
      issuer: "Deloitte",
      category: "Cybersecurity & Analytics",
      summary:
        "Practical Deloitte job simulations covering cybersecurity risk evaluation and data analytics workflows.",
    },
    {
      id: "hp-life-ai",
      title: "AI for Business Professionals",
      issuer: "HP LIFE / HP Foundation",
      category: "Applied AI",
      summary:
        "Practical understanding of applying AI tools in professional and operational workflows.",
    },
    {
      id: "aws-sim",
      title: "AWS Job Simulation",
      issuer: "Amazon Web Services",
      category: "Cloud Architecture",
      summary:
        "Applied cloud architecture and solution-design simulation exercises.",
    },
    {
      id: "ethical-hacking",
      title: "Ethical Hacking Training",
      issuer: "Cybersecurity Training",
      category: "Cybersecurity",
      summary:
        "Structured training covering ethical hacking principles, system vulnerabilities, and defensive security.",
    },
  ] as CertificationItem[],

  education: [
    {
      degree: "B.Tech, Mechanical Engineering",
      institution:
        "M. V. P's Karmaveer Adv. Baburao Ganpatrao Thakare College of Engineering (KBTCOE), Nashik",
      university: "Savitribai Phule Pune University (SPPU)",
      period: "Aug 2025 – Jun 2029 (Second Year Pursuing)",
      score: "CGPA: 9.05 / 10 (Sem I: 8.86 · Sem II: 9.23)",
      focus: [
        "Mechanical Design & AutoCAD",
        "Renewable Energy & EV Technology",
        "HVAC&R & Thermodynamics",
        "ISHRAE President-Elect & Team AGROWARRIORS",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC – 12th, PCM & Electronics)",
      institution: "K.T.H.M. College, Nashik",
      period: "Aug 2023 – Mar 2025",
      focus: ["Physics, Chemistry, Mathematics & Electronics", "State-Level Cricket & Sports"],
    },
    {
      degree: "Secondary School Certificate (SSC – 10th)",
      institution: "Shining Star Academy, Nashik",
      period: "Completed",
      focus: ["Academic & competitive sports foundation"],
    },
  ] as EducationItem[],

  experience: [
    {
      title: "Prompt Engineering Intern",
      organization: "Future Interns",
      period: "Dec 2026 – Present",
      type: "Internship · Remote",
      summary:
        "Developing applied prompt engineering systems across SaaS copywriting, UGC ad generation, and local HVAC SEO strategy.",
      points: [
        "Task 01: Built CopyCraft AI using React, TypeScript, React Three Fiber, and Google Gemini API.",
        "Task 02: Designed UGC AdCraft AI campaign for boAt Airdopes 141 Gen 2 with Synthesia AI workflow.",
        "Task 03: Created SEO ContentCraft AI (Nashik ClimateCare) for HVAC&R content clustering and local SEO.",
      ],
    },
    {
      title: "AI Automation Intern",
      organization: "TXON",
      period: "Dec 2026 – Present",
      type: "Internship · Remote",
      summary:
        "Working on AI-driven workflow automation and practical prompt/scripting tasks.",
      points: [
        "Designing automated AI workflows and structured prompt pipelines.",
      ],
    },
    {
      title: "C/C++ Intern",
      organization: "Cognifyz Technologies",
      period: "Dec 2025 – Mar 2026",
      type: "Internship · Remote",
      summary:
        "Built foundational C and C++ programming projects focusing on structured logic and problem solving.",
      points: [
        "Completed core C/C++ development tasks and structured algorithmic exercises.",
      ],
    },
    {
      title: "Engineering & Tech Intern",
      organization: "Scaler School of Technology",
      period: "Jun 2025 – Jul 2025",
      type: "Internship · Remote",
      summary:
        "Completed a structured summer program building technical problem-solving and modern software foundations.",
      points: [
        "Applied structured engineering thinking across coding and technology projects.",
      ],
    },
  ] as ExperienceItem[],
};
