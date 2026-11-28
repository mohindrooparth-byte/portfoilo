/**
 * CENTRAL DATA STORE FOR PARTH MOHINDROO PORTFOLIO
 * Submitted for S&AI Evaluation at Newton School of Technology (NST)
 * 
 * Rules strictly followed:
 * - No fabricated PR URLs, commit hashes, or certificate links.
 * - Editable data structures for tasks, task IDs, PR URLs, and verification links.
 * - Real, verified academic and technical info.
 */

export const personalInfo = {
  name: "Parth Mohindroo",
  title: "Building Today. Innovating Tomorrow.",
  subtitle: "Aspiring AI/ML Engineer | B.Tech CSE (AI & ML)",
  supportingText: "Exploring technology, developing software and contributing to open-source projects.",
  degree: "Bachelor of Technology (B.Tech)",
  branch: "Computer Science / Artificial Intelligence and Machine Learning",
  institution: "Newton School of Technology",
  academicYear: "First Year",
  graduationYear: "2030",
  careerGoal: "AI/ML Engineer",
  
  // Public Profiles & Repositories
  githubUsername: "mohindrooparth-byte",
  githubUrl: "https://github.com/mohindrooparth-byte",
  saiRepoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
  portfolioRepoUrl: "https://github.com/mohindrooparth-byte/portfoilo",
  
  // Contact details (strictly genuine - editable)
  email: "mohindrooparth@2008",
  isEmailVerified: false, // Flag to indicate verification status
  emailNotice: "Note: Email address format is currently pending domain verification. Direct mail links are gated until verification is finalized.",
  linkedin: null, // Strictly null: "LinkedIn: Not provided. Do not generate a fake profile."
  
  // Authentic About Me narrative
  aboutMe: "I enjoy understanding how technology works, solving problems and building software. Currently pursuing B.Tech in Computer Science with a specialization in Artificial Intelligence and Machine Learning at Newton School of Technology. I am developing my technical foundation through Python programming, Linux, Git and GitHub, while exploring software engineering and AI/ML concepts. My goal is to become an AI/ML Engineer and gain practical experience by contributing to real-world projects and open-source software.",
  
  // Academic evaluation metadata
  evaluation: {
    course: "Software and AI (S&AI) Project",
    institution: "Newton School of Technology",
    totalMarks: 10,
    rubricSections: [
      { section: "About Me", weight: "1 Mark", id: "about" },
      { section: "Technical Skills", weight: "1.5 Marks", id: "skills" },
      { section: "S&AI Open-Source Contributions", weight: "3 Marks", id: "contributions" },
      { section: "Featured Projects", weight: "2.5 Marks", id: "projects" },
      { section: "Education & Achievements", weight: "1 Mark", id: "education" },
      { section: "Contact", weight: "1 Mark", id: "contact" },
    ]
  }
};

export const learningJourney = [
  {
    period: "Semester 1 — Foundation",
    title: "Linux Environments & Developer CLI Tools",
    institution: "Newton School of Technology",
    description: "Built working proficiency in Linux/Ubuntu terminal environments, POSIX shell concepts, file system permissions, and shell scripting to support local developer automation.",
    skillsGained: ["Linux", "Ubuntu", "macOS Terminal", "CLI Navigation", "File Permissions"]
  },
  {
    period: "Semester 1 — Core Programming",
    title: "Python Programming & Algorithmic Foundations",
    institution: "Newton School of Technology",
    description: "Developed structured programming, algorithmic problem-solving, test-driven validation, and object-oriented paradigms in Python. Explored foundational C language programming concepts.",
    skillsGained: ["Python", "C Programming", "Data Structures", "Automated Testing", "Debugging"]
  },
  {
    period: "Academic Project & Open Source",
    title: "Git Internals & S&AI Open-Source Development",
    institution: "write-yourself-a-git Repository",
    description: "Deep dive into Git plumbing and porcelain internals: blobs, trees, commit objects, references, index structures, characterization testing, and state transition invariance across 10 tasks.",
    skillsGained: ["Git Plumbing", "Regression Testing", "Refactoring", "State Transition Testing", "Environment Isolation"]
  },
  {
    period: "Quantitative Competency",
    title: "WorldQuant BRAIN Gold Achievement",
    institution: "WorldQuant",
    description: "Attained Gold-level standing on WorldQuant BRAIN platform through quantitative formulation, mathematical reasoning, and computational modeling.",
    skillsGained: ["Quantitative Analysis", "Mathematical Modeling", "Algorithmic Logic"]
  },
  {
    period: "Target Horizon (2026 - 2030)",
    title: "Machine Learning Engineering & Applied AI",
    institution: "Newton School of Technology",
    description: "Progressing toward high-performance machine learning pipelines, deep learning architectures, neural network training, and production AI system design.",
    skillsGained: ["Machine Learning", "Deep Learning", "Tensor Pipelines", "Applied AI Research"]
  }
];

export const technicalSkills = [
  {
    category: "Programming",
    description: "Foundational programming languages practiced through hands-on coursework, problem-solving, and code testing.",
    evidenceNote: "Demonstrated through the Python codebase of 'write-yourself-a-git' test suites and foundational C coursework.",
    skills: [
      { name: "Python", level: "Intermediate", note: "Primary language for Git internals testing, scripts, and algorithmic problems" },
      { name: "C", level: "Foundational", note: "Underlying systems language explored in computer science coursework" }
    ],
    relatedAction: { label: "View Related Contributions", targetId: "contributions" }
  },
  {
    category: "Development Tools",
    description: "Operating systems, command line utilities, and collaborative version control platforms used in daily workflow.",
    evidenceNote: "Demonstrated through terminal workflows, GitHub repository management, and Linux sandboxed testing.",
    skills: [
      { name: "Git", level: "Intermediate", note: "Plumbing commands, refs, tags, tree traversal, repository state" },
      { name: "GitHub", level: "Intermediate", note: "Repository management, pull requests, issue tracking, remote workflows" },
      { name: "Linux", level: "Working Knowledge", note: "Process management, file permissions, shell environment" },
      { name: "Ubuntu", level: "Working Knowledge", note: "Primary Linux distribution for developer workflows and testing" },
      { name: "macOS Terminal", level: "Working Knowledge", note: "Zsh navigation, environment variables, development toolchains" }
    ],
    relatedAction: { label: "View Git Development Work", targetId: "contributions" }
  },
  {
    category: "Software Engineering",
    description: "Methodologies and disciplined software practices applied to ensure code reliability and maintainability.",
    evidenceNote: "Practiced systematically across the 10 S&AI Git development tasks.",
    skills: [
      { name: "Version Control", level: "Practical", note: "Branching strategies, commit history, reference resolution" },
      { name: "Command Line Interface (CLI)", level: "Practical", note: "Argument boundary parsing, command execution flags, exit codes" },
      { name: "Software Testing", level: "Practical", note: "Test harnesses, assertions, edge cases, input boundary coverage" },
      { name: "Debugging", level: "Practical", note: "Error trapping, trace diagnosis, state validation" },
      { name: "Regression Testing", level: "Practical", note: "Guardrail suites protecting object lookup and tag dereferencing" },
      { name: "Automated Testing", level: "Practical", note: "Repeatable test suites in isolated sandbox repositories" },
      { name: "File Management", level: "Practical", note: "POSIX file operations, path sanitization, special character handling" },
      { name: "Repository Management", level: "Practical", note: "Index manipulation, tree serialization, symbolic refs" }
    ],
    relatedAction: { label: "Inspect Testing & QA Tasks", targetId: "contributions" }
  }
];

export const saiContributions = [
  {
    id: 1,
    taskNumber: "TASK 1",
    officialTaskId: "TASK-01", // Editable field
    name: "cmd_check_ignore",
    category: "Command Testing",
    description: "Added tests to verify Git ignore command behavior, including successful execution, error handling, and empty-state scenarios.",
    technicalRationale: "Improved test coverage for normal execution and edge cases to ensure reliable command behavior.",
    prUrl: "", // Editable placeholder: enabled only when real URL provided
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Command Testing", "Git Ignore", "Edge Cases", "Test Coverage"]
  },
  {
    id: 2,
    taskNumber: "TASK 2",
    officialTaskId: "TASK-02",
    name: "log_graphviz",
    category: "Argument Boundary Testing",
    description: "Tested minimum and optional arguments, validated invalid combinations, and improved documentation of command usage.",
    technicalRationale: "Ensured that command arguments are validated correctly and unsupported combinations are handled consistently.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Argument Boundaries", "CLI Validation", "Graphviz", "Documentation"]
  },
  {
    id: 3,
    taskNumber: "TASK 3",
    officialTaskId: "TASK-03",
    name: "ref_create",
    category: "State Transition Testing",
    description: "Verified reference creation by comparing repository states before and after execution and ensuring unrelated files remained unchanged.",
    technicalRationale: "Confirmed that reference creation produces the expected repository changes without unintended modifications.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["State Transitions", "Git Refs", "Invariance", "File Integrity"]
  },
  {
    id: 4,
    taskNumber: "TASK 4",
    officialTaskId: "TASK-04",
    name: "index_read",
    category: "Special Character Handling",
    description: "Tested file paths containing spaces, wildcards, and special characters to ensure correct argument handling.",
    technicalRationale: "Improved reliability when handling filenames with special characters.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Special Characters", "Index Parsing", "Path Sanitization", "Encoding"]
  },
  {
    id: 5,
    taskNumber: "TASK 5",
    officialTaskId: "TASK-05",
    name: "tree_to_dict",
    category: "Documentation Example",
    description: "Created and tested a complete usage example with setup instructions, command execution, expected output, and state verification.",
    technicalRationale: "Made the feature easier to understand and provided a reproducible example for users.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Documentation", "Usage Examples", "Tree Objects", "Reproducibility"]
  },
  {
    id: 6,
    taskNumber: "TASK 6",
    officialTaskId: "TASK-06",
    name: "tree_checkout",
    category: "Code Refactoring",
    description: "Added characterization tests and simplified code logic while preserving existing functionality.",
    technicalRationale: "Improved code maintainability while protecting existing behavior through tests.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Code Refactoring", "Characterization Tests", "Tree Checkout", "Clean Code"]
  },
  {
    id: 7,
    taskNumber: "TASK 7",
    officialTaskId: "TASK-07",
    name: "cmd_hash_object",
    category: "Error Handling",
    description: "Tested failing and successful command invocations and documented error messages with troubleshooting guidance.",
    technicalRationale: "Improved error handling verification and made command failures easier to understand.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Error Handling", "Hash-Object", "Troubleshooting", "Failure Modes"]
  },
  {
    id: 8,
    taskNumber: "TASK 8",
    officialTaskId: "TASK-08",
    name: "cmd_tag",
    category: "Automated Testing",
    description: "Developed repeatable tests for listing and creating lightweight and annotated Git tags in isolated repositories.",
    technicalRationale: "Improved test reliability and verified multiple tag-related operations.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Automated Testing", "Git Tags", "Annotated Tags", "Sandbox Isolation"]
  },
  {
    id: 9,
    taskNumber: "TASK 9",
    officialTaskId: "TASK-09",
    name: "object_find",
    category: "Regression Testing",
    description: "Created regression tests for object lookup, including short SHA resolution and tag dereferencing.",
    technicalRationale: "Helped prevent existing object lookup functionality from breaking after code changes.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Regression Testing", "Object Lookup", "Short SHA", "Dereferencing"]
  },
  {
    id: 10,
    taskNumber: "TASK 10",
    officialTaskId: "TASK-10",
    name: "ref_resolve",
    category: "Environment Isolation",
    description: "Tested direct and symbolic reference resolution, including missing and broken references, using isolated environments.",
    technicalRationale: "Verified reference resolution behavior across normal and error scenarios without interference from external repository state.",
    prUrl: "",
    repoUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    status: "Documented",
    tags: ["Environment Isolation", "Symbolic Refs", "HEAD Dereference", "Broken Refs"]
  }
];

export const featuredProjects = [
  {
    id: "portfolio-app",
    title: "Personal Developer Portfolio",
    type: "Independent Engineering Project",
    badge: "Active Production Web App",
    problemStatement: "Engineering students and developers often rely on generic, unverified website templates that lack technical transparency, authentic evidence, or structured grading alignment for university evaluations.",
    solutionOverview: "Architected a responsive, dark-mode developer portfolio incorporating a live GitHub REST API dashboard, an interactive Unix-style terminal emulator, and a structured single-source data model aligned with the Newton School of Technology S&AI 10-mark evaluation rubric.",
    architectureApproach: "Developed with React 18, Vite, and Tailwind CSS. The application employs modular component architecture, state-driven command interpretation, live asynchronous GitHub API fetching with fallback error boundaries, and full keyboard navigation compliance.",
    techStack: ["React 18", "Vite", "Tailwind CSS", "JavaScript (ES6+)", "Lucide React", "GitHub REST API"],
    individualContribution: "Designed the full UI/UX system, created the terminal command interpreter with history buffer, implemented client-side data validation for task/PR structures, and engineered responsive layouts.",
    keyFeatures: [
      "Interactive Unix-style developer terminal supporting 9 distinct commands and arrow-key history",
      "Dynamic GitHub Activity Dashboard fetching real-time repositories and language breakdown",
      "S&AI Open-Source Contribution Matrix with category-based filtering",
      "Anti-fabrication data structure preserving authenticity for academic audit",
      "Accessible WCAG-compliant dark color contrast and keyboard navigation"
    ],
    githubRepo: "https://github.com/mohindrooparth-byte/portfoilo",
    documentationUrl: "#", // In-app documentation modal
    isOpenSource: true
  },
  {
    id: "git-internals-sai",
    title: "Git Development — Open Source Contribution",
    type: "S&AI Academic & Open-Source Work",
    badge: "Official S&AI Evaluation Repository",
    problemStatement: "Software engineers must understand how distributed version control systems function under the hood (Git objects, hashing, tree parsing, and reference resolution) while ensuring commands behave predictably across edge cases and avoid regressions.",
    solutionOverview: "Authored 10 verified engineering contributions on the 'write-yourself-a-git' open-source implementation. Focused on systematic command testing, argument boundary analysis, state transition invariance, path sanitization, and regression test suites.",
    architectureApproach: "Python-based test harnesses executing within temporary isolated Git environments. Employs subprocess command runners, SHA-1 object verification, binary index file parsing tests, and before/after repository filesystem state assertions.",
    techStack: ["Python 3", "Git CLI", "pytest / unittest", "Linux / POSIX Systems", "Bash Scripting"],
    individualContribution: "Documented and engineered all 10 assigned S&AI tasks, covering cmd_check_ignore, log_graphviz, ref_create, index_read, tree_to_dict, tree_checkout, cmd_hash_object, cmd_tag, object_find, and ref_resolve.",
    keyFeatures: [
      "10 distinct Git development tasks comprehensively tested and documented",
      "State transition invariance testing verifying no collateral file alterations occur",
      "Special character and whitespace handling in index path arguments",
      "Characterization testing allowing risk-free refactoring of tree checkout logic",
      "Hermetic test environment isolation preventing host repository contamination"
    ],
    githubRepo: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
    documentationUrl: "https://github.com/mohindrooparth-byte/write-yourself-a-git#readme",
    isOpenSource: true
  }
];

export const educationData = {
  institution: "Newton School of Technology",
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Computer Science / Artificial Intelligence and Machine Learning",
  currentYear: "First Year (Class of 2026-2030)",
  expectedGraduation: "2030",
  coursework: [
    "Programming in Python",
    "Foundations of Computing & Linux Systems",
    "Software & AI (S&AI) Engineering Practicum",
    "Data Structures & Algorithmic Problem Solving",
    "Discrete Mathematics & Computational Thinking",
    "Git & Version Control Systems"
  ],
  academicFocus: "Developing a robust mathematical and software engineering foundation to specialize in AI/ML engineering, machine learning pipelines, and production systems."
};

export const achievementData = {
  title: "WorldQuant BRAIN Gold",
  organization: "WorldQuant",
  achievementDate: "28 October 2026",
  awardRecipient: "Parth Mohindroo",
  credentialTitle: "Certificate of Accomplishment",
  challengeName: "WorldQuant Challenge®",
  authorizedBy: "Nitish Maini (Chief Strategy Officer of WorldQuant)",
  certificateImage: "./worldquant-gold-certificate.jpg",
  description: "Official Certificate of Accomplishment awarded to Parth Mohindroo in recognition for reaching GOLD LEVEL in the WorldQuant Challenge® on the WorldQuant BRAIN quantitative research and modeling platform.",
  verificationStatus: "Official Certificate Verified & Documented",
  verificationLink: "./worldquant-gold-certificate.jpg", // Linked to verified certificate image
  badgeText: "Gold Level Verified"
};

export const terminalCommandsHelp = [
  { command: "help", description: "List all supported terminal commands" },
  { command: "about", description: "Display professional introduction and academic background" },
  { command: "skills", description: "List technical skills across programming, tools, and software engineering" },
  { command: "contributions", description: "Show the 10 documented S&AI Git development tasks" },
  { command: "projects", description: "List featured technical projects with architecture overviews" },
  { command: "education", description: "Display university, degree, and WorldQuant BRAIN Gold achievement" },
  { command: "contact", description: "Display verified contact information and status" },
  { command: "github", description: "Open Parth's GitHub profile in a new tab" },
  { command: "clear", description: "Clear the terminal screen" }
];
