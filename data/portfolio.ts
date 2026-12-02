export interface ExperienceItem {
  company: string;
  role: string;
  dates: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  years?: string;
  details?: string[];
}

export interface ProjectItem {
  name: string;
  status?: string;
  description: string;
  techStack: string[];
  live?: string;
  repo?: string;
}

export const portfolio = {
  name: "Siddhi Dattatray Patil",
  shortName: "Siddhi Patil",
  initials: "SP",
  role: "B.Tech Mechanical Engineering | KBTCOE, Nashik",
  tagline:
    "Passionate about mechanical design, renewable energy, EV technology, and Arduino-based automation.",
  email: "patilsiddhi168@gmail.com",
  phone: "+91 81800 92764",
  github: "https://github.com/Siddhi-patil29",
  linkedin: "https://www.linkedin.com/in/siddhi-p-6a47b2344",
  location: "Nashik, Maharashtra, India",
  profileImage: "/profile.jpg",
  resumeUrl: "", // Add "/resume.pdf" after placing your PDF in public/resume.pdf
  about:
    "Second-year Mechanical Engineering student at KBTCOE, Nashik (9.05 CGPA in first year) interested in mechanical design, renewable energy, and EV technology. I am currently learning AutoCAD, have worked on Arduino-based automation and a solar EV charging project, and completed a 10-week internship at Scaler School of Technology. President-Elect of the ISHRAE Student Chapter and Secretary of MESA, with experience in event coordination, anchoring, and state-level cricket.",
  skills: {
    "Design & Tools": [
      "AutoCAD (currently learning)",
      "CAD",
      "Engineering Graphics",
      "Mechanical Design Fundamentals",
    ],
    Programming: ["C", "C++", "Python", "Arduino (Arduino IDE)", "GitHub"],
    "Renewable Energy": [
      "Solar PV Fundamentals",
      "EV Charging Systems",
      "Battery Energy Storage",
    ],
    "Core Subjects": [
      "Thermodynamics",
      "Engineering Mechanics",
      "Manufacturing Fundamentals",
    ],
    "Soft Skills": [
      "Leadership",
      "Public Speaking",
      "Teamwork",
      "Communication",
      "Event Coordination",
      "Problem Solving",
      "Time Management",
    ],
  },
  experience: [
    {
      company: "Scaler School of Technology",
      role: "Intern",
      dates: "10 Weeks",
      points: [
        "Completed a 10-week internship at Scaler School of Technology.",
      ],
    },
    {
      company:
        "ISHRAE Student Chapter (Indian Society of Heating, Refrigerating and Air-Conditioning Engineers)",
      role: "President-Elect",
      dates: "Leadership",
      points: [
        "Elected to lead the student chapter.",
        "Take part in HVAC-related technical activities, guest lectures, and networking with industry professionals.",
      ],
    },
    {
      company: "MESA | KBTCOE",
      role: "Secretary",
      dates: "Leadership",
      points: [
        "Handle coordination and communication for the association and its student events.",
      ],
    },
    {
      company: "SAE TIFAN | KBTCOE",
      role: "Club Member",
      dates: "Membership",
      points: [
        "Work on mechanical design and team-based innovation projects in the automotive and agricultural engineering space.",
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: "B.Tech, Mechanical Engineering",
      institution: "KBTCOE, Nashik",
      years: "Second Year (Pursuing)",
      details: [
        "CGPA: 9.05 / 10 (First Year)",
        "Focus areas: Mechanical Design, CAD, Renewable Energy, EV Technology, HVAC, Thermodynamics",
      ],
    },
    {
      degree: "HSC (12th)",
      institution: "K.T.H.M. College",
    },
    {
      degree: "SSC (10th)",
      institution: "Shining Star Academy",
    },
  ] as EducationItem[],
  projects: [
    {
      name: "Solar-Powered EV Charging Station",
      status: "Ongoing",
      description:
        "Designing a charging station that combines solar PV with battery storage to improve charging efficiency and reduce dependence on the grid.",
      techStack: [
        "Solar PV",
        "Battery Energy Storage",
        "EV Technology",
        "Renewable Energy",
      ],
    },
    {
      name: "Rain-Sensor Based Automatic Clothesline System",
      description:
        "Built an Arduino-controlled system that uses a rain sensor and an actuator to move clothes under cover when it rains.",
      techStack: ["Arduino", "C++", "Rain Sensor", "Actuator", "Automation"],
    },
  ] as ProjectItem[],
  certifications: [
    "C Programming Language – Certificate of Completion",
    "Python Programming – Certificate of Completion",
  ],
  achievements: [
    "Represented the state in Under-19 Girls Cricket; team finished 2nd.",
    "Division-level athletics participant.",
    "Took part in 3 hackathons focused on automation and problem-solving under time limits.",
    "Volunteered and gave technical presentations in SAE and automotive-related student activities.",
  ],
};
