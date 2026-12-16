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
    | "nashik-climatecare";
  title: string;
  subtitle: string;
  badge: string;
  objective: string;
  problemStatement?: string;
  proposedSolution?: string;
  highlights: string[];
  technologies: string[];
  contribution: string;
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
    profileImage: "/profile.jpg",
    resumeUrl: "/resume.pdf",
  },

  about: {
    summary:
      "I am a second-year B.Tech Mechanical Engineering student at KBTCOE, Nashik (Savitribai Phule Pune University) with a 9.05 first-year CGPA. My engineering journey combines core mechanical design, automotive R&D curiosity, and HVAC&R leadership with hands-on software, Arduino automation, and generative AI projects.",
    pillars: [
      {
        label: "Mechanical Engineering",
        detail:
          "Strong grounding in thermodynamics, engineering mechanics, and manufacturing fundamentals at KBTCOE, Nashik.",
      },
      {
        label: "Automotive Engineering & R&D",
        detail:
          "Active SAE TIFAN club member interested in vehicle systems, solar EV battery swapping infrastructure, and mechanical innovation.",
      },
      {
        label: "CAD/CAM & AutoCAD",
        detail:
          "Developing AutoCAD 2D & 3D engineering graphics skills toward precision component modeling and manufacturing readiness.",
      },
      {
        label: "HVAC&R Leadership",
        detail:
          "President-Elect of the ISHRAE Student Chapter at KBTCOE, engaging with thermal comfort systems, technical talks, and industry networking.",
      },
      {
        label: "Programming & AI Exposure",
        detail:
          "Certified in C and Python, building web and prompt-engineered AI applications on GitHub using Next.js, TypeScript, and Gemini.",
      },
      {
        label: "Teamwork & Discipline",
        detail:
          "Shaped by serving as MESA Secretary, coordinating technical student events, and competing in state-level U-19 cricket as DSO Captain.",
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
        "Thermodynamics, engineering mechanics, manufacturing fundamentals, solar PV fundamentals, and EV battery energy storage.",
      tools: ["Thermodynamics", "Engineering Mechanics", "Arduino IDE", "Solar PV Concepts"],
      application:
        "Designing the Solar EV Battery Swapping System concept and Arduino-actuated hardware prototypes.",
    },
    {
      id: "automotive",
      name: "Automotive Engineering",
      level: "Learning",
      category: "Mobility & Vehicle Systems",
      learned:
        "Vehicle subsystem fundamentals, EV 2W/3W energy management concepts, and team-based automotive design workflows.",
      tools: ["SAE TIFAN", "EV Battery Concepts", "Mechanical Subsystems"],
      application:
        "Contributing to mechanical design and innovation projects in SAE TIFAN and EV charging/swapping architecture.",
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
        "2D technical drafting, dimensioning, orthographic projections, and foundational 3D mechanical wireframe modeling.",
      tools: ["AutoCAD", "Engineering Drawing", "2D/3D Drafting"],
      application:
        "Drafting clean mechanical part layouts and building 3D geometric visualization skills.",
    },
    {
      id: "hvacr",
      name: "HVAC&R",
      level: "Learning",
      category: "Thermal & Refrigeration",
      learned:
        "Heating, ventilation, air-conditioning, refrigeration cycle basics, and energy-conscious thermal design.",
      tools: ["Thermodynamics", "ISHRAE Technical Sessions", "HVAC Content Strategy"],
      application:
        "Leading ISHRAE KBTCOE Student Chapter initiatives and authoring the Nashik ClimateCare HVAC SEO strategy pack.",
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
        "Completed C Programming certification and programmed microcontroller logic for rain-sensor hardware automation.",
    },
    {
      id: "python",
      name: "Python",
      level: "Experienced",
      category: "Programming & Vision",
      learned:
        "Modular Python scripting, algorithmic problem solving, and webcam computer-vision pipelines.",
      tools: ["Python", "OpenCV", "MediaPipe", "GitHub"],
      application:
        "Completed Python certification and built OpenCV + MediaPipe hand-gesture and eye-blink Windows control.",
    },
    {
      id: "genai",
      name: "Generative AI",
      level: "Learning",
      category: "AI Technology",
      learned:
        "Agentic AI foundations, LLM API integration, Google Cloud Generative AI concepts, and AI SaaS workflows.",
      tools: ["Google Gemini API", "Google Cloud GenAI", "Agentic AI Foundations"],
      application:
        "Integrated Gemini AI into CopyCraft AI and designed student career intelligence features in EngineerReady AI.",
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
      title: "EngineerReady AI",
      subtitle: "AI Career & Placement Readiness Platform",
      badge: "Live Web Application",
      objective:
        "Empower engineering students across Mechanical, CSE/IT, AI & DS, ECE, Electrical, Civil, and Chemical branches to prepare systematically for placements.",
      highlights: [
        "AI Resume Analyzer",
        "Mock Interview Preparation",
        "Career Recommendation",
        "Personalized Learning Paths",
        "Student Performance Prediction",
      ],
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      contribution:
        "Built the full-stack Next.js platform with Supabase authentication, student profile persistence, and interactive readiness modules.",
      liveUrl: "https://engineerready-ai.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/EngineerReady-AI",
    },
    {
      id: "solar-ev-station",
      title: "Solar EV Battery Swapping System",
      subtitle: "Renewable Energy & EV Infrastructure Design",
      badge: "Ongoing Engineering Project",
      objective:
        "Design a solar-assisted EV charging and battery swapping station tailored for electric two-wheelers and three-wheelers.",
      problemStatement:
        "Electric two- and three-wheeler riders face long charging wait times and heavy reliance on grid electricity, creating bottlenecks in daily mobility.",
      proposedSolution:
        "Combine solar PV generation with modular battery energy storage and dedicated swapping compartments so depleted packs can be exchanged rapidly while standby packs recharge from solar power.",
      highlights: [
        "Tilted solar PV array paired with local battery energy storage",
        "Modular battery swapping bays for 2W/3W EV packs",
        "Grid-independence & charging-efficiency focused energy management concept",
      ],
      technologies: [
        "Solar PV Fundamentals",
        "Battery Energy Storage",
        "EV Charging Systems",
        "Mechanical Layout Design",
      ],
      contribution:
        "System conceptualization, solar-storage integration design, and mechanical station architecture.",
      note: "Academic & engineering concept project (ongoing).",
    },
    {
      id: "copycraft-ai",
      title: "CopyCraft AI",
      subtitle: "Future Interns Prompt Engineering Task 01",
      badge: "Live SaaS Application",
      objective:
        "Generate tailored website copy, headlines, and brand messaging from structured business prompts in a modern interactive studio.",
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
      liveUrl: "https://future-pe-01-sepia.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_01",
    },
    {
      id: "nashik-climatecare",
      title: "Nashik ClimateCare SEO Project",
      subtitle: "Future Interns Prompt Engineering Task 03 · HVAC&R Domain",
      badge: "Prompt Engineering & HVAC SEO",
      objective:
        "Reusable prompt-engineering system for planning and producing SEO-focused blog clusters for an HVAC & Air Conditioning service concept in Nashik.",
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
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_03",
      note: "Concept demonstration repository for Future Interns Task 03.",
    },
  ] as FeaturedProject[],

  additionalProjects: [
    {
      title: "UGC AdCraft AI – boAt Airdopes 141 Gen 2",
      tag: "Future Interns Task 02",
      description:
        "AI-powered UGC advertising campaign featuring ad hooks, video scripts, Instagram captions, CTAs, hashtag sets, and an AI-presenter video created with Synthesia.",
      technologies: ["Prompt Engineering", "Synthesia AI", "Campaign Copywriting"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_02",
    },
    {
      title: "Rain-Sensor Based Automatic Clothesline System",
      tag: "Arduino Hardware Automation",
      description:
        "Built an Arduino-controlled mechatronic system using a rain sensor and actuator to automatically retract clothes under cover when rainfall is detected.",
      technologies: ["Arduino", "C++", "Rain Sensor", "Linear Actuator"],
    },
    {
      title: "OpenCV + MediaPipe Gesture Control",
      tag: "Computer Vision (Python)",
      description:
        "Webcam-based Windows computer controller tracking hands and facial landmarks: right hand adjusts brightness, left hand moves cursor, and eye blinks toggle Magnifier Zoom.",
      technologies: ["Python", "OpenCV", "MediaPipe"],
      repoUrl: "https://github.com/Siddhi-patil29/Gesture_Control",
    },
    {
      title: "Energy Guard",
      tag: "Sustainability Web Tool",
      description:
        "Smart web-based energy monitoring tool that analyzes 12 months of electricity usage to detect wastage, identify idle load, and suggest solar panel adoption.",
      technologies: ["HTML", "CSS", "JavaScript", "Energy Analytics"],
      repoUrl: "https://github.com/Siddhi-patil29/Energy-Guard",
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
        title: "DSO Cricket Captain",
        badge: "District Sports Organization",
        detail:
          "Served as District Sports Organization (DSO) Cricket Captain, leading match strategy, field coordination, and team discipline.",
      },
      {
        title: "Division-Level Athletics Participant",
        badge: "Track & Field",
        detail:
          "Competed at the division level in athletics alongside competitive state-level cricket.",
      },
      {
        title: "Hackathons & Technical Presentations",
        badge: "3 Hackathons · SAE",
        detail:
          "Competed in 3 automation-focused hackathons under time constraints and delivered technical presentations in SAE student activities.",
      },
    ],
    photos: [] as MediaPhoto[],
  },

  leadership: {
    primaryRole: {
      title: "President-Elect",
      organization: "ISHRAE Student Chapter, KBTCOE",
      fullOrg: "Indian Society of Heating, Refrigerating and Air-Conditioning Engineers",
      summary:
        "Elected to lead the ISHRAE Student Chapter at KBTCOE, advancing HVAC&R technical exposure, student engagement, and industry interaction.",
      responsibilities: [
        "Student chapter activities & annual technical planning",
        "Organizing HVAC&R guest lectures and technical events",
        "Driving student engagement and engineering awareness",
        "Coordinating teams and networking with industry professionals",
      ],
    },
    otherRoles: [
      {
        role: "Secretary",
        organization: "MESA | KBTCOE (Mechanical Engineering Students Association)",
        period: "Student Leadership",
        highlights: [
          "Manage coordination and communication for association initiatives and departmental student events.",
        ],
      },
      {
        role: "Club Member",
        organization: "SAE TIFAN | KBTCOE",
        period: "Engineering Team",
        highlights: [
          "Collaborate on mechanical design and team-based innovation projects in automotive and agricultural engineering.",
        ],
      },
    ] as LeadershipRole[],
    photos: [] as MediaPhoto[],
  },

  certifications: [
    {
      id: "agentic-ai",
      title: "Foundation of Agentic AI",
      issuer: "GitHub",
      category: "AI & Agents",
      summary:
        "Foundational training covering agentic AI concepts, tool-using workflows, and modern AI developer practices.",
    },
    {
      id: "google-cloud-genai",
      title: "Google Cloud Generative AI",
      issuer: "Google Cloud",
      category: "Generative AI",
      summary:
        "Verified learning journey in Generative AI fundamentals and cloud-based AI models.",
      credentialUrl: "https://g.dev/siddhi29patil",
    },
    {
      id: "deloitte-cyber",
      title: "Deloitte Cybersecurity Job Simulation",
      issuer: "Deloitte",
      category: "Cybersecurity",
      summary:
        "Practical cybersecurity job simulation covering security awareness, risk evaluation, and response workflows.",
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
    {
      id: "c-cert",
      title: "C Programming Language",
      issuer: "Certificate of Completion",
      category: "Programming",
      summary:
        "Core C programming fundamentals, control structures, functions, pointers, and problem-solving.",
    },
    {
      id: "python-cert",
      title: "Python Programming",
      issuer: "Certificate of Completion",
      category: "Programming",
      summary:
        "Python syntax, data structures, scripting, and foundational programming proficiency.",
    },
  ] as CertificationItem[],

  education: [
    {
      degree: "B.Tech, Mechanical Engineering",
      institution:
        "Karmaveer Baburao Ganpatrao Thakre College of Engineering (KBTCOE), Nashik",
      university: "Savitribai Phule Pune University (SPPU)",
      period: "Second Year (Pursuing)",
      score: "CGPA: 9.05 / 10 (First Year)",
      focus: [
        "Mechanical Design",
        "CAD / Engineering Graphics",
        "Renewable Energy & EV Technology",
        "HVAC&R & Thermodynamics",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC – 12th)",
      institution: "K.T.H.M. College, Nashik",
      period: "Completed",
      focus: ["Physics, Chemistry & Mathematics (Science Stream)"],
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
      period: "Dec 2026 (Tasks 01–03)",
      type: "Prompt Engineering & AI Applications",
      summary:
        "Completed three applied prompt engineering tasks spanning SaaS copywriting, UGC ad generation, and local HVAC SEO strategy.",
      points: [
        "Task 01: Built CopyCraft AI using React, TypeScript, React Three Fiber, and Google Gemini API.",
        "Task 02: Designed UGC AdCraft AI campaign for boAt Airdopes 141 Gen 2 with Synthesia AI presenter workflow.",
        "Task 03: Created SEO ContentCraft AI (Nashik ClimateCare) targeting HVAC&R content clustering and local SEO.",
      ],
    },
    {
      title: "Engineering & Tech Intern",
      organization: "Scaler School of Technology",
      period: "10 Weeks",
      type: "Internship",
      summary:
        "Completed a structured 10-week internship building technical problem-solving and modern software foundations.",
      points: [
        "Completed a 10-week internship program at Scaler School of Technology.",
        "Applied structured engineering thinking across coding and technology projects.",
      ],
    },
    {
      title: "Hardware, CAD & Interdisciplinary Technical Development",
      organization: "Academic & Student Club Exposure (KBTCOE)",
      period: "Ongoing",
      type: "Practical Engineering",
      summary:
        "Hands-on blending of mechanical hardware prototyping with modern software tools.",
      points: [
        "Built an Arduino-controlled rain-sensor automatic clothesline prototype using sensors and actuators.",
        "Designing a Solar EV Battery Swapping System concept for 2W/3W electric vehicles.",
        "Developing AutoCAD 2D/3D drafting skills alongside Python computer vision (OpenCV/MediaPipe) and Next.js web engineering.",
      ],
    },
  ] as ExperienceItem[],
};
