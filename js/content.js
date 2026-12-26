/* ==========================================================================
   Content: edit this file to update the portfolio. No HTML changes needed.
   Items marked [in brackets] are placeholders to replace.
   ========================================================================== */
const SITE = {
  /* Contact and links */
  name: "Ritik Bhure", // TODO: your name
  email: "ritikbhure06@gmail.com", // TODO: your professional email
  github: "https://github.com/ritikb24", // TODO
  linkedin: "https://www.linkedin.com/in/ritik-bhure-86a903234/", // TODO
  title: "Software Developer | Full-Stack Developer",
  website: "https://your-website.com", // TODO: optional personal website
  resume: "assets/Ritik_Bhure_Resume.pdf", // place your PDF in assets/
  cv: "assets/Ritik_Bhure_CV.pdf", // place your CV in assets/

  /* Words that cycle in the hero section */
  roles: [
    "Full-Stack Web Apps",
    "React.js Interfaces",
    "REST APIs with Node.js",
    "Data Structures and Algorithms",
  ],

  /* Skills: [category, [[name, devicon slug or ""], ...]]. Leave slug empty for no icon. */
  skills: [
    [
      "Programming Languages",
      [
        ["Java", "java"],
        ["JavaScript", "javascript"],
        ["Python", "python"],
        ["C", "c"],
        ["C++", "cplusplus"],
      ],
    ],
    [
      "Frontend Development",
      [
        ["HTML", "html5"],
        ["CSS", "css3"],
        ["JavaScript", "javascript"],
        ["React.js", "react"],
      ],
    ],
    [
      "Backend Development",
      [
        ["Node.js", "nodejs"],
        ["Express.js", "express"],
        ["REST APIs", ""],
      ],
    ],
    [
      "Databases",
      [
        ["MongoDB", "mongodb"],
        ["MySQL", "mysql"],
      ],
    ],
    [
      "Developer Tools",
      [
        ["Git", "git"],
        ["GitHub", "github"],
        ["VS Code", "vscode"],
        ["Postman", "postman"],
      ],
    ],
    [
      "Core Concepts",
      [
        ["Data Structures", ""],
        ["Algorithms", ""],
        ["OOP", ""],
        ["DBMS", ""],
      ],
    ],
  ],

  /* Featured projects. Set live to a URL to show the Live Demo button. */
  projects: [
    {
      name: "E-Commerce Application",
      img: "assets/project/Tech_Store.jpg",
      desc: "A full-stack shopping application with product listings, categories, authentication, a shopping cart, and order management.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      repo: "https://github.com/ritikb24/CodeAlpha_TechStore",
      live: "",
    },
    {
      name: "Mini Social Media Platform",
      img: "assets/project/Mini_Social_Media.jpg",
      desc: "A social app where users create posts, upload images, manage profiles, follow other users, interact with posts, and manage their own content.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      repo: "https://github.com/ritikb24/CodeAlpha_MIiniSocial_Media",
      live: "",
    },
  ],

  /* Internship experience (timeline) */
    experience: [
    {
      role: "Full Stack Developer Intern",
      org: "CodeAlpha",
      period: "10-08-2026 - 10-09-2026",
      location: "",
      logo: "assets/experience/codealpha.jpg",
      description: "",
      points: [
        "E-commerce Application: Developed a full-stack shopping application with product listings, categories, authentication, a shopping cart, and order management.",
        "Mini Social Media Platform: Built a social app where users can create posts, upload images, manage profiles, follow other users, interact with posts, and manage their own content."
      ],
      tech: ["React.js", "JavaScript", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Multer", "REST APIs", "HTML5", "CSS3", "Git", "GitHub"]
    }
  ],

  /* Education (timeline) */
  education: [
    {
      school: "Government College of Engineering, Yavatmal",
      location: "Yavatmal, Maharashtra",
      degree: "Bachelor of Technology (B.Tech)",
      course: "Computer Engineering",
      period: "2025 - 2028",
      pointer: "8.08 CGPA"
    },
    {
      school: "Government Polytechnic, Sakoli",
      location: "Sakoli, Maharashtra",
      diploma: "Diploma in Computer Technology",
      course: "Computer Technology",
      period: "2022 - 2025",
      percentage: "88.57%"
    },
    {
      school: "Yashwantrao Chavan Maharashtra Open University, Nashik",
      location: "Nashik, Maharashtra",
      degree: "Bachelor of Commerce (B.Com)",
      course: "Commerce",
      period: "2022 - 2025",
      percentage: "71.00%"
    },
    {
      school: "Nanaji Joshi Jr. College Shahapur",
      location: "Shahapur, Maharashtra",
      course: "HSC",
      period: "2020 - 2022"
    },
    {
      school: "Nanaji Joshi Mahavidyalaya Shahapur",
      location: "Shahapur, Maharashtra",
      course: "10th SSC",
      period: "2019 - 2020",
      percentage: "86.60%"
    }
  ],

  /* Certificates. Add or remove entries; the stat count updates automatically. */
  certs: [
    {
      title: "Internship",
      org: "CodeAlpha",
      date: "10-09-2026",
      img: "assets/certificate/Certificate_CodeAlpha_Cmpt.jpg",
      pdf: "assets/certificate/Certificate_CodeAlpha_Cmpt.pdf",
    },
    {
      title: "Letter of Recommendation",
      org: "CodeAlpha",
      date: "10-09-2026",
      img: "assets/certificate/LOR_CodeAlpha.jpg",
      pdf: "assets/certificate/LOR_CodeAlpha.pdf",
    },
    {
      title: "Top Game Creator",
      org: "Gimini by Google Ambassadors Program",
      date: "14-11-2026",
      img: "assets/certificate/Top_Game_Creator_Ritik_Bhure .jpg",
      pdf: "assets/certificate/Top_Game_Creator_Ritik_Bhure .pdf",
    },
    {
      title: "Operating System",
      org: "NPTEL",
      date: "18-10-2026",
      img: "assets/certificate/NPTL_Certificate(OS).jpg",
      pdf: "assets/certificate/NPTL_Certificate(OS).pdf",
    },
    {
      title: "Recon and Osint",
      org: "Devtown",
      date: "28-12-2025",
      img: "assets/certificate/Recon&Osint Certificate.jpg",
      pdf: "assets/certificate/Recon&Osint Certificate.pdf",
    },
    {
      title: "Internship",
      org: "Veedev Software Pvt. Ltd.",
      date: "15-07-2024",
      img: "assets/certificate/Veedev_Internship.jpeg",
      pdf: "assets/certificate/Veedev_Internship.pdf",
    },
  ],
};
