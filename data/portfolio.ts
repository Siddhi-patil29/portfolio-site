export type SkillLevel = "Beginner" | "Learning" | "Experienced";

export interface SkillSpecimen {
  id:
    | "autocad"
    | "cadcam"
    | "c-prog"
    | "python"
    | "genai"
    | "hvacr"
    | "mechanical";
  name: string;
  level: SkillLevel;
  category: string;
  learned: string;
  tools: string[];
  application: string;
}

export interface FeaturedProject {
  id:
    | "solar-ev-station"
    | "engineerready-ai"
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
      "Second-year Mechanical Engineering student at KBTCOE, Nashik bridging mechanical design, automotive engineering, HVAC&R systems, CAD/CAM, and emerging AI technologies with disciplined leadership.",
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
        label: "Automotive & R&D",
        detail:
          "Active SAE TIFAN club member interested in vehicle systems, solar EV charging/swapping infrastructure, and practical engineering innovation.",
      },
      {
        label: "CAD/CAM & Design",
        detail:
          "Developing engineering graphics and AutoCAD drafting workflows toward precision component modeling and manufacturing readiness.",
      },
      {
        label: "HVAC&R Leadership",
        detail:
          "Elected President-Elect of the ISHRAE Student Chapter at KBTCOE, engaging with thermal systems, lectures, and industry networking.",
      },
      {
        label: "Coding & AI Exposure",
        detail:
          "Certified in C and Python, building full-stack and prompt-engineered AI applications on GitHub using Next.js, TypeScript, and Gemini.",
      },
      {
        label: "Teamwork & Discipline",
        detail:
          "Shaped by serving as MESA Secretary, organizing student events, and competing in state-level U-19 cricket as DSO Captain.",
      },
    ],
  },

  skills: [
    {
      id: "autocad",
      name: "AutoCAD",
      level: "Learning",
      category: "Engineering Drafting",
      learned:
        "2D orthographic views, geometric dimensioning, mechanical part layouts, and foundational 3D wireframe workflows.",
      tools: ["AutoCAD", "Engineering Graphics", "2D Drafting"],
      application:
        "Creating structured technical drawings and mechanical component layouts during coursework and design practice.",
    },
    {
      id: "cadcam",
      name: "CAD/CAM",
      level: "Learning",
      category: "Design & Manufacturing",
      learned:
        "Engineering design principles, tolerancing concepts, and aligning geometry with manufacturing processes.",
      tools: ["CAD Concepts", "Engineering Drawing", "Manufacturing Fundamentals"],
      application:
        "Supporting team mechanical design explorations in SAE TIFAN and academic workshops.",
    },
    {
      id: "c-prog",
      name: "C Programming",
      level: "Experienced",
      category: "Core Programming",
      learned:
        "Structured programming, functions, arrays, pointers, logic building, and embedded syntax foundations.",
      tools: ["C", "C++", "Arduino IDE"],
      application:
        "Completed C Programming certification and programmed Arduino microcontroller logic for sensor-driven automation.",
    },
    {
      id: "python",
      name: "Python",
      level: "Experienced",
      category: "Programming & Vision",
      learned:
        "Modular Python scripting, data handling, computer vision pipelines, and automation.",
      tools: ["Python", "OpenCV", "MediaPipe", "GitHub"],
      application:
        "Completed Python certification and built OpenCV + MediaPipe hand-gesture and eye-blink Windows control.",
    },
    {
      id: "genai",
      name: "Generative AI",
      level: "Learning",
      category: "AI & Prompt Engineering",
      learned:
        "Structured prompt engineering, agentic AI foundations, LLM API integration, and SEO/content generation workflows.",
      tools: ["Google Gemini API", "Prompt Engineering", "Agentic AI Foundations"],
      application:
        "Built EngineerReady AI, CopyCraft AI, UGC AdCraft AI, and Nashik ClimateCare SEO systems.",
    },
    {
      id: "hvacr",
      name: "HVAC&R",
      level: "Learning",
      category: "Thermal & Refrigeration",
      learned:
        "Fundamentals of heating, ventilation, air conditioning, refrigeration cycles, and energy-conscious building systems.",
      tools: ["Thermodynamics", "ISHRAE Technical Sessions", "HVAC Content Strategy"],
      application:
        "President-Elect at ISHRAE KBTCOE Student Chapter and author of the Nashik ClimateCare HVAC SEO strategy pack.",
    },
    {
      id: "mechanical",
      name: "Mechanical Engineering",
      level: "Learning",
      category: "Core Domain",
      learned:
        "Thermodynamics, engineering mechanics, energy systems, solar PV fundamentals, and EV battery energy storage.",
      tools: ["Thermodynamics", "Engineering Mechanics", "Solar PV", "EV Systems"],
      application:
        "Designing a Solar-Powered EV Charging / Battery Swapping Station concept and Arduino-actuated hardware prototypes.",
    },
  ] as SkillSpecimen[],

  featuredProjects: [
    {
      id: "solar-ev-station",
      title: "Solar EV Battery Swapping Station",
      subtitle: "Renewable Energy & EV Infrastructure Design",
      badge: "Ongoing Engineering Project",
      objective:
        "Design a solar-assisted EV charging and battery swapping station tailored for electric two-wheelers and three-wheelers.",
      problemStatement:
        "Electric two- and three-wheeler riders face long charging wait times and heavy reliance on grid electricity, creating bottlenecks in daily urban and semi-urban mobility.",
      proposedSolution:
        "Combine rooftop solar PV generation with modular battery energy storage and dedicated swapping compartments so depleted packs can be exchanged rapidly while standby packs recharge from clean solar energy.",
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
        "Built the full-stack Next.js application with Supabase authentication, `student_profiles` persistence, and interactive student readiness workflows.",
      liveUrl: "https://engineerready-ai.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/EngineerReady-AI",
    },
    {
      id: "copycraft-ai",
      title: "CopyCraft AI",
      subtitle: "AI Website Copywriting SaaS (Future Interns Task 01)",
      badge: "Live 3D SaaS App",
      objective:
        "Generate tailored website copy, headlines, and brand messaging from structured business prompts through a responsive interactive studio.",
      highlights: [
        "Brand-voice & business copy generation powered by Google Gemini",
        "Interactive 3D canvas built with React Three Fiber & Drei",
        "Serverless backend routes deployed on Vercel",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Three.js / R3F",
        "Framer Motion",
        "Google Gemini API",
      ],
      contribution:
        "Developed during the Future Interns Prompt Engineering Internship (`FUTURE_PE_01`) integrating Gemini AI serverless endpoints with an interactive frontend.",
      liveUrl: "https://future-pe-01-sepia.vercel.app/",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_01",
    },
    {
      id: "nashik-climatecare",
      title: "Nashik ClimateCare SEO Project",
      subtitle: "HVAC&R Content Strategy & SEO Pack (Future Interns Task 03)",
      badge: "Prompt Engineering & HVAC Domain",
      objective:
        "Build a reusable prompt-engineering system for planning and producing SEO-focused blog clusters for an HVAC & Air Conditioning service concept in Nashik.",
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
        "Authored reusable prompt workflows and complete HVAC content cluster documentation combining mechanical HVAC&R awareness with digital SEO planning.",
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_03",
      note: "Concept business demonstration repository (not a commercial business website).",
    },
  ] as FeaturedProject[],

  additionalProjects: [
    {
      title: "Rain-Sensor Based Automatic Clothesline System",
      tag: "Arduino Hardware Automation",
      description:
        "Built an Arduino-controlled mechatronic system using a rain sensor and actuator to automatically retract clothes under cover when rainfall is detected.",
      technologies: ["Arduino", "C++", "Rain Sensor", "Linear Actuator"],
    },
    {
      title: "UGC AdCraft AI – boAt Airdopes 141 Gen 2",
      tag: "Future Interns Task 02",
      description:
        "AI-powered UGC advertising campaign including ad hooks, video scripts, Instagram captions, CTAs, hashtag sets, and an AI-presenter video created with Synthesia.",
      technologies: ["Prompt Engineering", "Synthesia AI", "Campaign Copywriting"],
      repoUrl: "https://github.com/Siddhi-patil29/FUTURE_PE_02",
    },
    {
      title: "OpenCV + MediaPipe Gesture Control",
      tag: "Computer Vision (Python)",
      description:
        "Webcam-based Windows computer controller tracking hands and facial landmarks: right hand adjusts brightness, left hand moves cursor, and eye blinks toggle Windows Magnifier Zoom.",
      technologies: ["Python", "OpenCV", "MediaPipe"],
      repoUrl: "https://github.com/Siddhi-patil29/Gesture_Control",
    },
    {
      title: "Energy Guard",
      tag: "Sustainability Web Tool",
      description:
        "Smart web-based energy monitoring tool that analyzes 12 months of electricity usage to spot wastage, identify idle load, and suggest solar panel adoption.",
      technologies: ["HTML", "CSS", "JavaScript", "Energy Analytics"],
      repoUrl: "https://github.com/Siddhi-patil29/Energy-Guard",
    },
  ] as RepoProject[],

  cricket: {
    heading: "STATE-LEVEL CRICKET ACHIEVEMENT",
    highlights: [
      {
        title: "U-19 Girls State-Level Cricket",
        badge: "State 2nd Place – 2024",
        detail:
          "Represented the state in Under-19 Girls Cricket competition, finishing as State Runners-Up (2nd Place) in 2024.",
      },
      {
        title: "District Sports Organization (DSO) Captain",
        badge: "Team Leadership",
        detail:
          "Served as DSO Captain, leading strategy, field coordination, team morale, and match discipline under high pressure.",
      },
      {
        title: "Division-Level Athletics Participant",
        badge: "Track & Field",
        detail:
          "Competed at the division level in athletics alongside competitive team cricket.",
      },
      {
        title: "Hackathons & Technical Presentations",
        badge: "3 Hackathons + SAE",
        detail:
          "Participated in 3 automation-focused hackathons under strict time limits and delivered technical presentations in SAE activities.",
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
      title: "Deloitte Cybersecurity",
      issuer: "Deloitte (Job Simulation)",
      category: "Cybersecurity",
      summary:
        "Practical cybersecurity job simulation exploring security awareness, risk evaluation, and response workflows.",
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
      issuer: "Security Training",
      category: "Cybersecurity",
      summary:
        "Structured training covering ethical hacking principles, system vulnerabilities, and defensive thinking.",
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
      focus: ["Strong academic & sports foundation"],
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
        "Designing a Solar-Powered EV Charging & Battery Swapping Station concept for 2W/3W electric vehicles.",
        "Developing AutoCAD drafting skills alongside Python computer vision (OpenCV/MediaPipe) and Next.js web engineering.",
      ],
    },
  ] as ExperienceItem[],
};
