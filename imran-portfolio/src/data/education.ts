export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  description: string;
  link?: string; // The '?' means this property is optional
}

export const education: EducationItem[] = [
  {
    degree: "Master of Arts - MA",
    institution: "Govt. B. L. College, Khulna",
    duration: "July 2008 - March 2010",
    description:
      "Master of Arts in English focusing on literary history, critical theory, and advanced textual analysis. Developed strong research capabilities, refined academic writing skills, and cultivated a deep understanding of cultural and historical contexts through rigorous coursework and independent study.",
    // No link here; the template safely skips it now
  },
  {
    degree: "CSE Fundamental with Phitron",
    link: "https://phitron.io/verification?validationNumber=PHBATCH221975801081",
    institution: "Phitron.io | online course",
    duration: "September 2022 - October 2023",
    description:
      "CSE Fundamentals with Phitron is a Computer Science Fundamentals organized by Phitron.io. The key coursework & skills they provided are: Programming & DSA: Advanced concepts in C, C++, Data Structures (Stack, Queue, Tree, Graph), and Algorithm Design. Problem Solving: Solved 500+ algorithmic problems across various online platforms and participated in competitive coding. Software Development: Object-Oriented Programming (OOP), Database Systems (SQL), and Server Management. The course Builds foundational software engineering projects utilizing modern technology and provides practical experience in backend development and server deployment.",
  },
  {
    degree: "Machine Learning Professional",
    institution: "Bangladesh Hi-Tech Park Authority | Training conducted by DotCom Systems Ltd. and Wizard Software & Technology Bangladesh Ltd.",
    duration: "January 2025 - May 2025 | 160 Hours",
    description: "Completed a 160-hour professional training program on 4IR Technology, covering machine learning fundamentals, supervised and unsupervised learning, regression, classification, clustering, model evaluation and tuning, deep learning, neural networks, natural language processing, reinforcement learning, model deployment, and introductory MLOps. The program included 120 hours of technical training and 40 hours of soft-skills training.",
  },
  {
    degree: "Complete Web Development Certificate",
    link: "https://i.ibb.co.com/h1YsnwPc/imran-hossain-web-development-certificate.jpg", 
    institution: "Programming Hero",
    duration: "July 2025 - May 2026",
    description:
      "Earned after successfully graduating from Batch 12 of Programming Hero's intensive web development program. Developed robust skills in full-stack JavaScript, React, HTML5, CSS3, and modern web frameworks while building multiple production-ready portfolio projects.",
  },
  {
    degree: "AI Workflows & Agents", 
    institution: "Grameenphone Academy",
    duration: "Completed — July 2026",
    link: "/certificates/ai-workflows-agents.jpg",
    description:
      "Successfully completed the AI Workflows & Agents programme. Certificate of Excellence dated July 29, 2026.",
  },
  {
    degree: "Next Level Software Development with AI Engineering",
    institution: "Programming Hero",
    duration: "Currently pursuing",
    description:
      "An ongoing advanced learning programme covering full-stack engineering, TypeScript, Next.js, backend development, database engineering, AI engineering, production engineering, and software architecture.",
  },
];
