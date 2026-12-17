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
  category: string;
  learned: string;
  tools: string[];
  application: string;
}

export interface FeaturedProject {
  id:
    | "solar-ev-station"
    | "engineerready-ai"
    | "arduino-clothesline"
    | "gesture-control";
  indexLabel: string;
  category: string;
  title: string;
  subtitle: string;
  badge: string;
  image?: string;
  imageAlt?: string;
  previewKind?: "arduino" | "vision";
  problemStatement: string;
  role: string;
  outcome: string;
  objective: string;
  proposedSolution?: string;
  highlights: string[];
  technologies: string[];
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
  featured?: boolean;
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
    heroIntro:
      "Second-year Mechanical Engineering student at KBTCOE, Nashik, focused on mechanical design, automotive systems, HVAC&R, CAD/CAM, and practical AI integration.",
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
      "I am a second-year B.Tech Mechanical Engineering student at KBTCOE, Nashik (Savitribai Phule Pune University, 2025–2029) with a 9.05 first-year CGPA (Sem I SGPA: 8.86, Sem II SGPA: 9.23). My coursework and projects span mechanical design, thermodynamics, CAD drafting, Arduino hardware automation, MATLAB computing, and applied software engineering.",
    pillars: [
      {
        label: "Mechanical & Thermal Foundations",
        detail:
          "Coursework in thermodynamics, computational fluid mechanics, engineering mechanics, and manufacturing processes at KBTCOE, Nashik.",
      },
      {
        label: "Automotive & Clean Mobility",
        detail:
          "Hands-on interest in vehicle subsystems, agricultural/automotive design workflows, and off-grid EV charging station concepts.",
      },
      {
        label: "CAD Drafting & Computing",
        detail:
          "Trained in AutoCAD 2D/3D engineering drawings, MATLAB matrix computation, and technical dimensioning standards.",
      },
      {
        label: "HVAC&R & Sustainable Cooling",
        detail:
          "Focused on refrigeration cycles, low-GWP refrigerants, solar PV energy conversion, and practical thermal systems.",
      },
      {
        label: "Embedded & Software Engineering",
        detail:
          "Experience programming microcontrollers in C/C++, computer-vision automation in Python, and full-stack Next.js web tools.",
      },
      {
        label: "Execution & Teamwork",
        detail:
          "Demonstrated discipline organizing engineering events, coordinating student operations, and competing at the state level.",
      },
    ],
  },

  skills: [
    {
      id: "mechanical",
      name: "Mechanical Engineering",
      category: "Core Engineering",
      learned:
        "Thermodynamics, computational fluid mechanics, engineering mechanics, manufacturing fundamentals, solar PV, and MATLAB modeling.",
      tools: ["Thermodynamics", "Computational Fluid Mechanics", "MATLAB", "Solar PV"],
      application:
        "Applying mechanical and fluid principles to thermal system posters, EV station layout design, and embedded actuation prototypes.",
    },
    {
      id: "automotive",
      name: "Automotive Engineering",
      category: "Mobility & Vehicle Systems",
      learned:
        "Vehicle subsystem fundamentals, EV 2W/3W battery swapping concepts, and agricultural/automotive team design workflows.",
      tools: ["Vehicle Systems", "EV Battery Architecture", "Mechanical Assemblies"],
      application:
        "Collaborating on mechanical subsystem concepts for student vehicle competitions and electric mobility infrastructure.",
    },
    {
      id: "cadcam",
      name: "CAD/CAM",
      category: "Design & Manufacturing",
      learned:
        "Engineering design principles, tolerances, orthographic layouts, and aligning part geometry with manufacturing processes.",
      tools: ["CAD Fundamentals", "Engineering Graphics", "Manufacturing Fundamentals"],
      application:
        "Translating part concepts into standardized orthographic drawings and manufacturable component layouts.",
    },
    {
      id: "autocad",
      name: "AutoCAD 2D & 3D",
      category: "Engineering Drafting",
      learned:
        "2D technical drafting, dimensioning, orthographic projections, and foundational 3D mechanical modeling.",
      tools: ["AutoCAD", "SourceCAD Essentials", "2D/3D Drafting"],
      application:
        "Drafting clean 2D mechanical component layouts and 3D bracket geometry following SourceCAD coursework.",
    },
    {
      id: "hvacr",
      name: "HVAC&R",
      category: "Thermal & Refrigeration",
      learned:
        "Heating, ventilation, air-conditioning, ozone-safe smart refrigeration cycles, and energy-conscious thermal design.",
      tools: ["Thermal Cycles", "Low-GWP Refrigerants", "HVAC System Awareness"],
      application:
        "Presented \"Ozone-Safe Smart Refrigeration\" at the Daikin Global Student Poster Competition 2026 (REFCOLD India).",
    },
    {
      id: "c-prog",
      name: "C Programming",
      category: "Core Programming",
      learned:
        "Structured programming, control flow, arrays, pointers, functions, and embedded C/C++ logic.",
      tools: ["C", "C++", "Arduino IDE"],
      application:
        "Completed C/C++ training at Cognifyz Technologies and programmed microcontroller logic for hardware automation.",
    },
    {
      id: "python",
      name: "Python",
      category: "Programming & Vision",
      learned:
        "Modular Python scripting, algorithmic problem solving, and webcam computer-vision pipelines.",
      tools: ["Python (IIT Bombay)", "OpenCV", "MediaPipe", "PyAutoGUI"],
      application:
        "Built touchless OpenCV + MediaPipe hand-gesture and eye-blink Windows control using landmark tracking.",
    },
    {
      id: "genai",
      name: "Generative AI",
      category: "AI Technology",
      learned:
        "Agentic AI foundations, LLM API integration, Google Cloud Generative AI Studio, and automation workflows.",
      tools: ["Google Gemini API", "Google Cloud GenAI", "Simplilearn GenAI"],
      application:
        "Integrated LLM workflows into deployed developer tools and AI automation internship deliverables.",
    },
    {
      id: "prompt-eng",
      name: "Prompt Engineering",
      category: "Applied AI Systems",
      learned:
        "Structured system prompts, multi-stage content generation, UGC ad scripting, and SEO keyword clustering.",
      tools: ["Prompt Frameworks", "Synthesia AI", "SEO Content Systems"],
      application:
        "Delivered three complete Future Interns projects across SaaS copywriting, UGC ad pipelines, and local HVAC SEO.",
    },
  ] as SkillSpecimen[],

  featuredProjects: [
    {
      id: "solar-ev-station",
      indexLabel: "01",
      category: "SIH 2026 · CLEAN MOBILITY & MECHANICAL LAYOUT",
      title: "Solar EV Battery Swapping System",
      subtitle: "Smart India Hackathon 2026 · 2W/3W Off-Grid Concept",
      badge: "Mechanical & EV Concept",
      image: "/images/projects/solar-ev-swapping.jpg",
      imageAlt: "Solar-powered EV battery swapping station architectural concept render",
      problemStatement:
        "Electric 2W/3W riders lose productive hours waiting for grid-dependent slow charging.",
      role:
        "Led Team Sustainable on solar-storage integration, bay layout, and station workflow architecture.",
      outcome:
        "Delivered a modular solar-buffered battery swapping station blueprint for Smart India Hackathon 2026.",
      objective:
        "Design a solar-assisted EV charging and battery swapping station tailored for electric two-wheelers and three-wheelers.",
      proposedSolution:
        "Combine tilted solar PV generation with local battery energy storage and dedicated swapping compartments so depleted packs exchange quickly while standby packs recharge.",
      highlights: [
        "Tilted solar PV canopy paired with local battery buffer storage",
        "Modular swapping bay layout sized for 2W and 3W EV packs",
        "Reduced grid-peak dependency through solar-first charging flow",
      ],
      technologies: [
        "Solar PV Design",
        "Battery Energy Storage",
        "EV Charging Systems",
        "Mechanical Layout",
      ],
      note: "Smart India Hackathon (SIH) 2026 engineering concept project.",
    },
    {
      id: "engineerready-ai",
      indexLabel: "02",
      category: "FULL-STACK PLATFORM · PLACEMENT READINESS",
      title: "EngineerReady AI",
      subtitle: "Next.js & Supabase Multi-Branch Engineering Platform",
      badge: "Live Web Application",
      image: "/images/projects/engineerready-ai.png",
      imageAlt: "EngineerReady AI live web application landing page screenshot",
      problemStatement:
        "Engineering students across core and software branches lack a unified workspace for placement readiness tracking.",
      role:
        "Built and deployed the full-stack Next.js frontend, Supabase authentication, and student profile flows.",
      outcome:
        "Launched a live platform serving Mechanical, CSE, ECE, Electrical, Civil, and Chemical study paths.",
      objective:
        "Empower engineering students across branches to organize resume analysis, mock interviews, and branch readiness in one platform.",
      highlights: [
        "AI Resume Analyzer & Career Recommendation flows",
        "Mock Interview Preparation & Personalized Learning Paths",
        "Supabase Auth & student progress persistence on Vercel",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      liveUrl: "https://engineerready-ai.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/EngineerReady-AI",
    },
    {
      id: "arduino-clothesline",
      indexLabel: "03",
      category: "MECHATRONICS · EMBEDDED AUTOMATION",
      title: "Arduino Automatic Clothesline System",
      subtitle: "Rain-Sensing Embedded Hardware Prototype",
      badge: "Hardware Automation",
      previewKind: "arduino",
      problemStatement:
        "Sudden rainfall soaks outdoor drying racks when households are away from home.",
      role:
        "Wrote the Arduino C++ control loop wiring a rain-drop sensor module to drive actuator retraction.",
      outcome:
        "Built a working rain-triggered actuation prototype that automatically retracts racks under shelter.",
      objective:
        "Build a deterministic microcontroller-driven mechatronic mechanism reacting automatically to ambient moisture detection.",
      highlights: [
        "Debounced rain-sensor threshold sensing in Arduino C++",
        "Bidirectional motor/actuator control with travel limits",
        "Autonomous weather-triggered retraction state machine",
      ],
      technologies: ["Arduino", "C++", "Rain Sensor", "Linear Actuator"],
    },
    {
      id: "gesture-control",
      indexLabel: "04",
      category: "COMPUTER VISION · HUMAN-MACHINE INTERFACE",
      title: "OpenCV + MediaPipe Gesture Control",
      subtitle: "Real-Time Touchless Windows Input Controller",
      badge: "Python & Vision Project",
      previewKind: "vision",
      problemStatement:
        "Hands-busy workshop and lab setups make standard keyboard and mouse control inconvenient.",
      role:
        "Implemented the Python OpenCV + MediaPipe hand and facial landmark pipeline mapped to PyAutoGUI.",
      outcome:
        "Shipped a real-time touchless controller supporting cursor movement, brightness control, and eye-blink zoom.",
      objective:
        "Enable reliable webcam-based Windows control using real-time hand gestures and facial eye-aspect ratio tracking.",
      highlights: [
        "Left-hand OS cursor tracking & right-hand brightness adjustment",
        "Eye-blink landmark threshold for Magnifier zoom toggle",
        "Filtered low-latency webcam frame processing in Python",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
      repoUrl: "https://github.com/Siddhi-patil29/Gesture_Control",
    },
  ] as FeaturedProject[],

  additionalProjects: [
    {
      title: "CopyCraft AI",
      tag: "Live SaaS · Future Interns Task 01",
      description:
        "React, TypeScript, React Three Fiber, and Google Gemini API website copy generator deployed on Vercel.",
      technologies: ["React", "TypeScript", "R3F", "Gemini API"],
      liveUrl: "https://future-pe-01-sepia.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_01",
    },
    {
      title: "Nashik ClimateCare SEO Project",
      tag: "HVAC&R SEO · Future Interns Task 03",
      description:
        "Structured local SEO keyword clustering and HVAC&R content planning framework targeting Nashik cooling services.",
      technologies: ["Prompt Engineering", "Local SEO", "HVAC&R"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_03",
    },
    {
      title: "UGC AdCraft AI",
      tag: "AI Video Pipeline · Future Interns Task 02",
      description:
        "Prompt-engineered UGC campaign scripts, social hooks, and Synthesia AI presenter workflow for boAt Airdopes 141 Gen 2.",
      technologies: ["Prompt Engineering", "Synthesia AI"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_02",
    },
    {
      title: "Energy Guard",
      tag: "Sustainability Web Tool",
      description:
        "Analyzes 12 months of electricity usage to surface idle-load wastage patterns and rooftop solar adoption cues.",
      technologies: ["HTML", "CSS", "JavaScript", "Energy Analytics"],
      repoUrl: "https://github.com/Siddhi-patil29/Energy-Guard",
    },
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
        title: "Daikin Poster & Automation Hackathons",
        badge: "Technical Presentations",
        detail:
          "Presented at Daikin Global Student Poster Competition 2026 (REFCOLD India) and competed in 3 automation hackathons.",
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
          "Led cross-disciplinary coordination for the Solar EV Battery Swapping System proposal.",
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
      featured: true,
      date: "26 Jun 2026",
      credentialId: "541ODAF6FDWO",
      summary:
        "Coursework covering computational fluid mechanics and aerodynamic airflow analysis around a spoiler.",
      fileUrl: "/certificates/coursera-cfd.png",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/verify/541ODAF6FDWO",
    },
    {
      id: "autocad-sourcecad",
      title: "AutoCAD Essential Course for Complete Beginners",
      issuer: "SourceCAD",
      category: "CAD Drafting",
      featured: true,
      date: "09 Dec 2026",
      summary:
        "Foundational 2D CAD drawing, drafting tools, and mechanical geometry skills.",
      fileUrl: "/certificates/sourcecad-autocad.png",
    },
    {
      id: "matlab-onramp",
      title: "MATLAB Onramp",
      issuer: "MathWorks",
      category: "Engineering Computing",
      featured: true,
      date: "02 Dec 2026",
      summary:
        "Hands-on MATLAB fundamentals for engineering computation, matrices, and data plotting.",
      fileUrl: "/certificates/mathworks-matlab.png",
    },
    {
      id: "solar-heatspring",
      title: "Introduction to Solar PV Design, Installation & Code",
      issuer: "HeatSpring",
      category: "Renewable Energy",
      featured: true,
      date: "03 Dec 2026",
      summary:
        "Principles of solar PV energy conversion, installation fundamentals, and clean energy systems.",
      fileUrl: "/certificates/heatspring-solar.png",
    },
    {
      id: "ishrae-membership",
      title: "ISHRAE Nashik Chapter Student Membership",
      issuer: "ISHRAE",
      category: "Professional Membership",
      featured: true,
      date: "Aug 2026 – Aug 2027",
      credentialId: "140487",
      summary:
        "Active student member of the Indian Society of Heating, Refrigerating and Air-Conditioning Engineers.",
      fileUrl: "/certificates/ishrae-membership.png",
    },
    {
      id: "unstop-startup",
      title: "eDC's Startup Clinic 4.0",
      issuer: "Unstop · IIT Delhi",
      category: "Entrepreneurship",
      date: "26 Feb 2026",
      credentialId: "bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
      summary:
        "Certificate of Participation in eDC's Startup Clinic 4.0 organised by IIT Delhi.",
      fileUrl: "/certificates/unstop-startup.png",
      credentialUrl:
        "https://unstop.com/certificate-preview/bd5b3a9d-ef4c-4e56-9632-a39c25534b84",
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
      id: "genai-simplilearn",
      title: "Generative AI Literacy",
      issuer: "Simplilearn",
      category: "Generative AI",
      date: "22 Nov 2026",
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
      id: "google-cloud-genai",
      title: "Google Cloud Generative AI",
      issuer: "Google Cloud",
      category: "Generative AI",
      summary:
        "Verified completion in Introduction to Generative AI Studio and cloud-based AI models.",
      credentialUrl: "https://g.dev/siddhi29patil",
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
        "Thermodynamics & Fluid Mechanics",
        "Renewable Energy & EV Systems",
        "Engineering Mechanics & Manufacturing",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC – 12th, PCM & Electronics)",
      institution: "K.T.H.M. College, Nashik",
      period: "Aug 2023 – Mar 2025",
      focus: ["Physics, Chemistry, Mathematics & Electronics", "Chemiad Science Quiz Finalist"],
    },
    {
      degree: "Secondary School Certificate (SSC – 10th)",
      institution: "Shining Star Academy, Nashik",
      period: "Completed",
      focus: ["Secondary Mathematics & Science Foundation"],
    },
  ] as EducationItem[],

  experience: [
    {
      title: "Prompt Engineering Intern",
      organization: "Future Interns",
      period: "Dec 2026 – Present",
      status: "Ongoing",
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
      status: "Ongoing",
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
      status: "Completed",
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
      period: "Jun 2025 – Jul 2025 (10 Weeks)",
      status: "Completed",
      type: "Internship · Remote",
      summary:
        "Completed a 10-week summer program building technical problem-solving and modern software foundations.",
      points: [
        "Applied structured engineering thinking across coding and technology projects.",
      ],
    },
  ] as ExperienceItem[],
};
