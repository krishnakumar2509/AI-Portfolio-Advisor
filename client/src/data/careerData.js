export const CAREER_PATHS = [
  {
    id: "full-stack-developer",
    title: "Full Stack Developer",
    category: "Web Engineering",
    summary:
      "Design, build, and deploy end-to-end web applications covering interactive user interfaces, REST APIs, databases, and cloud deployment.",
    learningRequirements:
      "Requires solid command of HTML/CSS/JavaScript, a modern frontend framework like React, server-side runtime & REST design, relational/NoSQL databases, authentication, and Git workflows.",
    estimatedTimeline: "6 - 9 months",
    skills: {
      beginner: ["HTML5 & Semantic Markup", "CSS3 & Flexbox/Grid", "JavaScript (ES6+)", "Git & GitHub"],
      intermediate: ["React.js & Hooks", "Node.js", "Express.js & REST APIs", "MongoDB / SQL"],
      advanced: ["Authentication (JWT/OAuth)", "System Design & Caching", "Automated Testing", "Docker & CI/CD"],
    },
    roadmap: [
      {
        id: "fs-1",
        level: "Beginner",
        title: "Modern JavaScript & DOM Fundamentals",
        objective: "Master closures, async/await, array methods, fetch API, and ES6+ modules.",
        activity: "Build an interactive expense tracker using vanilla JS and localStorage.",
        duration: "2 weeks",
      },
      {
        id: "fs-2",
        level: "Beginner",
        title: "Responsive UI with CSS Grid & Flexbox",
        objective: "Create accessible, mobile-first layouts across desktop, tablet, and mobile viewports.",
        activity: "Recreate a multi-section SaaS dashboard layout with media queries.",
        duration: "1.5 weeks",
      },
      {
        id: "fs-3",
        level: "Beginner",
        title: "Git Version Control & Collaboration",
        objective: "Use branching, rebasing, pull requests, and clean commit conventions.",
        activity: "Push a structured repository with feature branches and a clear README.",
        duration: "1 week",
      },
      {
        id: "fs-4",
        level: "Intermediate",
        title: "React Component Architecture & State",
        objective: "Build reusable components, manage state with hooks, and handle side effects cleanly.",
        activity: "Create a multi-view task manager with filtering, sorting, and persistence.",
        duration: "3 weeks",
      },
      {
        id: "fs-5",
        level: "Intermediate",
        title: "Node.js & Express REST APIs",
        objective: "Structure routes, middleware, input validation, and centralized error handling.",
        activity: "Build a RESTful API with CRUD endpoints and Postman/curl integration tests.",
        duration: "2.5 weeks",
      },
      {
        id: "fs-6",
        level: "Intermediate",
        title: "Database Modeling with MongoDB & SQL",
        objective: "Design schemas, indexes, relationships, and efficient queries.",
        activity: "Connect your Express API to MongoDB/PostgreSQL with schema validation.",
        duration: "2 weeks",
      },
      {
        id: "fs-7",
        level: "Advanced",
        title: "Authentication, Security & Role Access",
        objective: "Implement password hashing, JWT/session auth, CORS policies, and rate limiting.",
        activity: "Add signup/login and protected routes to your full-stack app.",
        duration: "2 weeks",
      },
      {
        id: "fs-8",
        level: "Advanced",
        title: "Testing, Performance & Deployment",
        objective: "Write API/UI tests, optimize bundle size, and deploy frontend + backend reliably.",
        activity: "Deploy a full-stack application with environment variables and CI checks.",
        duration: "2 weeks",
      },
    ],
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    category: "Web Engineering",
    summary:
      "Craft fast, accessible, and responsive user interfaces with modern JavaScript frameworks, state management, and web performance optimization.",
    learningRequirements:
      "Requires deep mastery of CSS layout systems, browser internals, JavaScript async patterns, React component design, accessibility (WCAG), and frontend testing.",
    estimatedTimeline: "4 - 6 months",
    skills: {
      beginner: ["HTML5 & Accessibility", "CSS3 & Responsive Design", "JavaScript ES6+", "Git Basics"],
      intermediate: ["React.js", "TypeScript", "REST & GraphQL Consumption", "State Management"],
      advanced: ["Core Web Vitals Optimization", "Unit & E2E Testing", "Design Systems", "Build Tooling (Vite)"],
    },
    roadmap: [
      {
        id: "fe-1",
        level: "Beginner",
        title: "Semantic HTML & Web Accessibility",
        objective: "Build keyboard-navigable, screen-reader-friendly UI with proper landmarks and ARIA.",
        activity: "Audit and fix accessibility issues on a multi-form web page.",
        duration: "1 week",
      },
      {
        id: "fe-2",
        level: "Beginner",
        title: "Advanced CSS Layouts & Design Tokens",
        objective: "Use CSS Grid, Flexbox, custom properties, and responsive fluid typography.",
        activity: "Build a responsive portfolio grid and navigation drawer without frameworks.",
        duration: "2 weeks",
      },
      {
        id: "fe-3",
        level: "Intermediate",
        title: "React Hooks, Routing & Custom Hooks",
        objective: "Manage complex UI state, memoization, and reusable logic with custom hooks.",
        activity: "Build a search-and-filter catalog app with URL/state synchronization.",
        duration: "3 weeks",
      },
      {
        id: "fe-4",
        level: "Intermediate",
        title: "TypeScript for React Applications",
        objective: "Type props, API responses, generics, and discriminated unions safely.",
        activity: "Convert a JavaScript React project into strict TypeScript.",
        duration: "2 weeks",
      },
      {
        id: "fe-5",
        level: "Advanced",
        title: "Web Performance & Code Splitting",
        objective: "Reduce bundle size, prevent unnecessary re-renders, and optimize LCP/CLS.",
        activity: "Profile a React app using DevTools and implement lazy route loading.",
        duration: "1.5 weeks",
      },
      {
        id: "fe-6",
        level: "Advanced",
        title: "Frontend Testing with Vitest & Playwright",
        objective: "Write reliable component unit tests and critical-path end-to-end tests.",
        activity: "Add automated tests covering form validation and user flows.",
        duration: "2 weeks",
      },
    ],
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    category: "Systems & APIs",
    summary:
      "Architect reliable server-side services, APIs, database schemas, authentication pipelines, and scalable distributed workflows.",
    learningRequirements:
      "Requires strong knowledge of HTTP, REST API design, Node.js/Python/Java, SQL and NoSQL databases, security best practices, caching, and containerization.",
    estimatedTimeline: "5 - 8 months",
    skills: {
      beginner: ["HTTP & REST Principles", "Node.js / Python", "Git & Linux CLI", "JSON & Data Modeling"],
      intermediate: ["Express.js", "PostgreSQL & MongoDB", "Auth & Security", "Error Handling & Logging"],
      advanced: ["Redis Caching & Queues", "Microservices & API Gateways", "Docker", "Load Testing & Observability"],
    },
    roadmap: [
      {
        id: "be-1",
        level: "Beginner",
        title: "HTTP Protocol, Status Codes & REST Design",
        objective: "Understand request/response lifecycles, headers, idempotency, and clean resource URLs.",
        activity: "Document a REST API specification for an e-commerce service.",
        duration: "1 week",
      },
      {
        id: "be-2",
        level: "Beginner",
        title: "Node.js Runtime & Asynchronous Programming",
        objective: "Master event loop behavior, streams, file I/O, promises, and error propagation.",
        activity: "Build a CLI log analyzer using Node.js streams.",
        duration: "2 weeks",
      },
      {
        id: "be-3",
        level: "Intermediate",
        title: "Express Middleware & Input Validation",
        objective: "Build modular routers, request validators, rate limiters, and structured error responses.",
        activity: "Create a multi-resource Express service with centralized error handling.",
        duration: "2.5 weeks",
      },
      {
        id: "be-4",
        level: "Intermediate",
        title: "SQL & NoSQL Database Engineering",
        objective: "Model normalized tables, write joins/aggregations, and optimize query indexes.",
        activity: "Benchmark indexed vs. non-indexed queries on a 50k-row dataset.",
        duration: "3 weeks",
      },
      {
        id: "be-5",
        level: "Advanced",
        title: "Caching, Background Jobs & Message Queues",
        objective: "Use Redis for caching/sessions and offload heavy tasks to async job workers.",
        activity: "Implement cached API endpoints and an async email/report queue.",
        duration: "2 weeks",
      },
      {
        id: "be-6",
        level: "Advanced",
        title: "Containerization & API Testing",
        objective: "Package services with Docker and run automated integration test suites.",
        activity: "Dockerize an Express + Database stack with Docker Compose.",
        duration: "2 weeks",
      },
    ],
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "Data & Insights",
    summary:
      "Transform raw datasets into actionable business insights using SQL, Python, statistical analysis, and clear visual storytelling.",
    learningRequirements:
      "Requires proficiency in spreadsheets, SQL querying, Python (Pandas/NumPy), data cleaning, exploratory data analysis, and BI dashboarding.",
    estimatedTimeline: "4 - 6 months",
    skills: {
      beginner: ["Excel / Spreadsheets", "SQL Basics", "Descriptive Statistics", "Data Cleaning"],
      intermediate: ["Advanced SQL (Joins/CTEs)", "Python (Pandas & NumPy)", "Matplotlib / Seaborn", "Power BI / Tableau"],
      advanced: ["A/B Testing & Hypothesis Testing", "Cohort & Funnel Analysis", "Data Warehousing", "Automated Reporting"],
    },
    roadmap: [
      {
        id: "da-1",
        level: "Beginner",
        title: "Spreadsheet Modeling & Data Cleaning",
        objective: "Use pivot tables, lookup functions, and data validation to summarize datasets.",
        activity: "Clean and summarize a multi-sheet sales dataset with KPI tables.",
        duration: "1.5 weeks",
      },
      {
        id: "da-2",
        level: "Beginner",
        title: "SQL Querying Fundamentals",
        objective: "Filter, group, aggregate, and sort relational data accurately.",
        activity: "Solve 25 real-world business queries on an orders database.",
        duration: "2 weeks",
      },
      {
        id: "da-3",
        level: "Intermediate",
        title: "Window Functions, CTEs & Complex Joins",
        objective: "Compute running totals, rankings, and retention metrics directly in SQL.",
        activity: "Build a monthly customer cohort retention query using CTEs.",
        duration: "2 weeks",
      },
      {
        id: "da-4",
        level: "Intermediate",
        title: "Exploratory Data Analysis with Python",
        objective: "Manipulate DataFrames with Pandas, handle missing data, and plot distributions.",
        activity: "Publish an EDA notebook uncovering trends in a public dataset.",
        duration: "3 weeks",
      },
      {
        id: "da-5",
        level: "Advanced",
        title: "Statistical Testing & Experimentation",
        objective: "Design and interpret A/B tests using confidence intervals and p-values.",
        activity: "Analyze a product experiment dataset and write an executive summary.",
        duration: "2 weeks",
      },
      {
        id: "da-6",
        level: "Advanced",
        title: "Interactive BI Dashboards & Storytelling",
        objective: "Design clear executive dashboards focused on decision-making metrics.",
        activity: "Create a 3-view KPI dashboard with drill-down filters.",
        duration: "2 weeks",
      },
    ],
  },
  {
    id: "ai-ml-engineer",
    title: "AI/ML Engineer",
    category: "Artificial Intelligence",
    summary:
      "Build, evaluate, and deploy machine learning models and LLM-powered applications using modern Python, APIs, and MLOps workflows.",
    learningRequirements:
      "Requires strong Python fundamentals, linear algebra & probability basics, scikit-learn/PyTorch, LLM prompting & RAG patterns, evaluation metrics, and API deployment.",
    estimatedTimeline: "6 - 10 months",
    skills: {
      beginner: ["Python Programming", "NumPy & Pandas", "Linear Algebra & Probability", "Git"],
      intermediate: ["Scikit-Learn & Classical ML", "Neural Networks (PyTorch)", "Cloudflare Workers AI / LLM APIs", "Prompt Engineering"],
      advanced: ["RAG & Vector Databases", "Model Evaluation & Guardrails", "FastAPI / Model Serving", "MLOps & Monitoring"],
    },
    roadmap: [
      {
        id: "ai-1",
        level: "Beginner",
        title: "Python & Scientific Computing Foundations",
        objective: "Write clean vectorized Python using NumPy, Pandas, and virtual environments.",
        activity: "Build a data preprocessing pipeline for tabular datasets.",
        duration: "2 weeks",
      },
      {
        id: "ai-2",
        level: "Beginner",
        title: "Math for Machine Learning",
        objective: "Understand vectors, matrices, gradients, probability distributions, and loss functions.",
        activity: "Implement linear regression from scratch using NumPy.",
        duration: "2 weeks",
      },
      {
        id: "ai-3",
        level: "Intermediate",
        title: "Supervised & Unsupervised ML with Scikit-Learn",
        objective: "Train, cross-validate, and tune classification, regression, and clustering models.",
        activity: "Build an end-to-end churn prediction model with precision/recall analysis.",
        duration: "3 weeks",
      },
      {
        id: "ai-4",
        level: "Intermediate",
        title: "LLM Integration & Structured Outputs",
        objective: "Design reliable prompts, JSON schemas, error handling, and safety checks with Cloudflare Workers AI.",
        activity: "Create a structured document analyzer API backed by Cloudflare Workers AI.",
        duration: "2 weeks",
      },
      {
        id: "ai-5",
        level: "Advanced",
        title: "Retrieval-Augmented Generation (RAG)",
        objective: "Chunk documents, generate embeddings, perform semantic search, and ground LLM answers.",
        activity: "Build a Q&A assistant over custom technical documentation with citations.",
        duration: "3 weeks",
      },
      {
        id: "ai-6",
        level: "Advanced",
        title: "AI Evaluation, Latency & Production Serving",
        objective: "Measure hallucination rate, latency, token cost, and deploy behind REST APIs.",
        activity: "Create an automated eval script testing 20+ edge-case prompts.",
        duration: "2 weeks",
      },
    ],
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    category: "Cloud & Infrastructure",
    summary:
      "Automate software delivery, container orchestration, infrastructure-as-code, cloud security, and system observability.",
    learningRequirements:
      "Requires Linux administration, networking fundamentals, Git & CI/CD pipelines, Docker & Kubernetes, cloud platforms, and monitoring tools.",
    estimatedTimeline: "6 - 9 months",
    skills: {
      beginner: ["Linux & Bash Scripting", "Networking & DNS", "Git Workflows", "YAML & Configuration"],
      intermediate: ["Docker & Containerization", "CI/CD (GitHub Actions)", "Cloud Fundamentals (AWS/GCP)", "Nginx & Reverse Proxies"],
      advanced: ["Kubernetes Orchestration", "Terraform (IaC)", "Prometheus & Grafana", "Security & Secrets Management"],
    },
    roadmap: [
      {
        id: "do-1",
        level: "Beginner",
        title: "Linux Systems, Permissions & Shell Scripting",
        objective: "Navigate Linux filesystems, manage processes/systemd, and automate tasks with Bash.",
        activity: "Write a Bash health-check and automated backup script.",
        duration: "2 weeks",
      },
      {
        id: "do-2",
        level: "Beginner",
        title: "Networking, TCP/IP, DNS & TLS",
        objective: "Troubleshoot ports, DNS resolution, firewalls, HTTP proxies, and SSL certificates.",
        activity: "Configure Nginx as a reverse proxy for a local Node.js service.",
        duration: "2 weeks",
      },
      {
        id: "do-3",
        level: "Intermediate",
        title: "Docker Images & Multi-Container Stacks",
        objective: "Write minimal multi-stage Dockerfiles and orchestrate services with Compose.",
        activity: "Containerize a React + Express app with health checks.",
        duration: "2.5 weeks",
      },
      {
        id: "do-4",
        level: "Intermediate",
        title: "CI/CD Automation Pipelines",
        objective: "Automate linting, testing, image builds, and deployments on every pull request.",
        activity: "Set up a GitHub Actions workflow running tests and Docker builds.",
        duration: "2 weeks",
      },
      {
        id: "do-5",
        level: "Advanced",
        title: "Infrastructure as Code with Terraform",
        objective: "Provision reproducible cloud networks, compute, and managed databases declaratively.",
        activity: "Define a staging environment using modular Terraform configs.",
        duration: "3 weeks",
      },
      {
        id: "do-6",
        level: "Advanced",
        title: "Kubernetes & Production Observability",
        objective: "Deploy pods, services, rolling updates, and monitor metrics/logs/alerts.",
        activity: "Deploy a multi-service app to a local Kubernetes cluster with dashboards.",
        duration: "3 weeks",
      },
    ],
  },
];

export function resolveCareerPathByGoal(goalTitle) {
  if (!goalTitle) return CAREER_PATHS[0];
  const normalized = goalTitle.trim().toLowerCase();
  const exact = CAREER_PATHS.find(
    (c) => c.title.toLowerCase() === normalized || c.id === normalized
  );
  if (exact) return exact;

  if (normalized.includes("ai") || normalized.includes("ml")) {
    return CAREER_PATHS.find((c) => c.id === "ai-ml-engineer") || CAREER_PATHS[0];
  }
  if (normalized.includes("front")) {
    return CAREER_PATHS.find((c) => c.id === "frontend-developer") || CAREER_PATHS[0];
  }
  if (normalized.includes("back")) {
    return CAREER_PATHS.find((c) => c.id === "backend-developer") || CAREER_PATHS[0];
  }
  if (normalized.includes("data")) {
    return CAREER_PATHS.find((c) => c.id === "data-analyst") || CAREER_PATHS[0];
  }
  if (normalized.includes("devops") || normalized.includes("cloud")) {
    return CAREER_PATHS.find((c) => c.id === "devops-engineer") || CAREER_PATHS[0];
  }
  return CAREER_PATHS[0];
}
