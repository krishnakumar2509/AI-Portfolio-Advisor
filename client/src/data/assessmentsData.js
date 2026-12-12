export const SKILL_ASSESSMENTS = [
  {
    id: "javascript",
    skill: "JavaScript",
    description: "Core language mechanics, scope, closures, async/await, and ES6+ patterns.",
    questions: [
      {
        id: "js-1",
        topic: "Closures & Scope",
        difficulty: "Intermediate",
        question: "What does a closure allow an inner JavaScript function to do?",
        options: [
          "Access variables from its outer lexical scope even after the outer function has returned",
          "Automatically execute asynchronously on a separate thread",
          "Prevent any variable in the global scope from being modified",
          "Convert synchronous callbacks into Promises",
        ],
        correctIndex: 0,
        explanation:
          "A closure retains a reference to its lexical environment, allowing the inner function to access outer variables after the outer call finishes.",
      },
      {
        id: "js-2",
        topic: "Event Loop & Async",
        difficulty: "Intermediate",
        question: "Which queue is processed first after the current call stack clears in JavaScript?",
        options: [
          "setTimeout macrotask queue",
          "Promise microtask queue",
          "DOM rendering queue",
          "setInterval callback queue",
        ],
        correctIndex: 1,
        explanation:
          "Microtasks (such as Promise .then/.catch callbacks) run to completion before the next macrotask (like setTimeout).",
      },
      {
        id: "js-3",
        topic: "Array Methods",
        difficulty: "Beginner",
        question: "Which array method returns a new array containing only elements that pass a predicate?",
        options: ["Array.prototype.forEach", "Array.prototype.reduce", "Array.prototype.filter", "Array.prototype.find"],
        correctIndex: 2,
        explanation:
          "filter() creates a shallow copy of the array with every element that returns truthy from the callback; find() only returns the first matching element.",
      },
      {
        id: "js-4",
        topic: "Equality & Types",
        difficulty: "Beginner",
        question: "What is the key difference between == and === in JavaScript?",
        options: [
          "=== performs type coercion before comparing, == does not",
          "=== compares both value and type without coercion",
          "== only works on numbers and strings",
          "There is no difference in strict mode",
        ],
        correctIndex: 1,
        explanation:
          "Strict equality (===) returns false if operands have different types, whereas loose equality (==) performs type coercion.",
      },
      {
        id: "js-5",
        topic: "Error Handling",
        difficulty: "Intermediate",
        question: "How do you handle a rejected Promise inside an async function?",
        options: [
          "Wrap the await expression in a try...catch block",
          "Pass a second argument to the async keyword",
          "Use window.onerror inside the function",
          "Call Promise.resolve() before await",
        ],
        correctIndex: 0,
        explanation:
          "When an awaited Promise rejects, it throws an error that can be caught using standard try...catch.",
      },
      {
        id: "js-6",
        topic: "Immutability & Spread",
        difficulty: "Beginner",
        question: "What does const objCopy = { ...original } create?",
        options: [
          "A deep clone of all nested objects",
          "A shallow copy of enumerable own properties",
          "A frozen immutable object",
          "A direct reference alias to original",
        ],
        correctIndex: 1,
        explanation:
          "Object spread copies top-level enumerable properties by value/reference, so nested objects still share references.",
      },
    ],
  },
  {
    id: "react",
    skill: "React.js",
    description: "Components, hooks, state updates, rendering behavior, and performance.",
    questions: [
      {
        id: "react-1",
        topic: "Hooks & Effects",
        difficulty: "Beginner",
        question: "When does a useEffect hook with an empty dependency array [] run?",
        options: [
          "On every single re-render",
          "Once after the component mounts (and cleanup on unmount)",
          "Only when props change",
          "Before the initial render completes",
        ],
        correctIndex: 1,
        explanation:
          "An empty dependency array tells React the effect depends on no reactive values, so it runs after initial mount (twice in StrictMode dev to verify cleanup).",
      },
      {
        id: "react-2",
        topic: "List Rendering",
        difficulty: "Beginner",
        question: "Why should each item in a React list have a stable, unique key prop?",
        options: [
          "To style the element automatically with CSS",
          "To help React reconcile which items changed, were added, or removed",
          "To make the item clickable without an event handler",
          "Because HTML requires a key attribute on every tag",
        ],
        correctIndex: 1,
        explanation:
          "Keys allow React's reconciliation algorithm to match elements across renders reliably without losing state or re-creating DOM nodes unnecessarily.",
      },
      {
        id: "react-3",
        topic: "State Management",
        difficulty: "Intermediate",
        question: "When updating state based on the previous state value, what is the safest pattern?",
        options: [
          "Mutate the state variable directly and force update",
          "Use the functional updater: setCount((prev) => prev + 1)",
          "Call setCount(count + 1) inside a loop",
          "Store the state in a global window variable",
        ],
        correctIndex: 1,
        explanation:
          "The functional updater guarantees you receive the latest queued state even when React batches multiple updates.",
      },
      {
        id: "react-4",
        topic: "Controlled Forms",
        difficulty: "Beginner",
        question: "What defines a controlled input component in React?",
        options: [
          "Its value is driven by React state and updated via onChange",
          "It uses document.getElementById to read its value",
          "It cannot accept user keyboard input",
          "It validates itself without JavaScript",
        ],
        correctIndex: 0,
        explanation:
          "In a controlled component, React state is the single source of truth for the input's value.",
      },
      {
        id: "react-5",
        topic: "Memoization",
        difficulty: "Advanced",
        question: "What is the purpose of the useMemo hook?",
        options: [
          "To persist state in localStorage automatically",
          "To cache the result of an expensive computation between renders unless dependencies change",
          "To fetch data from an API on mount",
          "To create DOM refs without re-rendering",
        ],
        correctIndex: 1,
        explanation:
          "useMemo skips recomputing a derived value when its dependency array has not changed.",
      },
      {
        id: "react-6",
        topic: "Component Architecture",
        difficulty: "Intermediate",
        question: "How do two sibling components typically share synchronized state without a third-party store?",
        options: [
          "Lift the shared state up to their closest common parent and pass props/callbacks down",
          "Read each other's local useState variables directly",
          "Store values inside CSS custom properties",
          "Duplicate the state and sync using setInterval",
        ],
        correctIndex: 0,
        explanation:
          "Lifting state up to a common parent (or using React Context) keeps sibling UI synchronized cleanly.",
      },
    ],
  },
  {
    id: "nodejs",
    skill: "Node.js & Express",
    description: "Server runtime, middleware pipelines, REST APIs, and error handling.",
    questions: [
      {
        id: "node-1",
        topic: "Express Middleware",
        difficulty: "Beginner",
        question: "What does calling next() inside an Express middleware function do?",
        options: [
          "Immediately sends a 200 OK response",
          "Passes control to the next matching middleware or route handler",
          "Restarts the Express server",
          "Closes the database connection",
        ],
        correctIndex: 1,
        explanation:
          "Middleware must either terminate the request-response cycle or call next() to hand off to the next handler.",
      },
      {
        id: "node-2",
        topic: "HTTP Status Codes",
        difficulty: "Beginner",
        question: "Which HTTP status code is most appropriate when client input fails validation?",
        options: ["200 OK", "201 Created", "400 Bad Request", "500 Internal Server Error"],
        correctIndex: 2,
        explanation:
          "400 Bad Request indicates the server cannot process the request due to invalid client-provided input.",
      },
      {
        id: "node-3",
        topic: "JSON Body Parsing",
        difficulty: "Beginner",
        question: "Why do Express apps include app.use(express.json())?",
        options: [
          "To enable HTTPS encryption",
          "To parse incoming JSON request bodies into req.body",
          "To serve static HTML files",
          "To connect automatically to MongoDB",
        ],
        correctIndex: 1,
        explanation:
          "express.json() is built-in middleware that parses payloads with Content-Type: application/json and populates req.body.",
      },
      {
        id: "node-4",
        topic: "Environment & Secrets",
        difficulty: "Intermediate",
        question: "Why should API tokens like CF_API_TOKEN stay in backend .env files rather than React frontend code?",
        options: [
          "Frontend JavaScript runs in the user's browser and is publicly inspectable",
          "Vite cannot read string variables",
          "Node.js rejects requests unless dotenv is installed",
          "Browsers block JSON responses if an API key is used",
        ],
        correctIndex: 0,
        explanation:
          "Anything shipped in frontend bundles can be read by any user via browser DevTools; secrets must stay on the server.",
      },
      {
        id: "node-5",
        topic: "CORS",
        difficulty: "Intermediate",
        question: "What problem does the cors middleware solve during local development?",
        options: [
          "Compresses JavaScript bundles",
          "Allows a browser running on one origin (e.g., localhost:5173) to make requests to an API on another origin (e.g., localhost:5000)",
          "Encrypts passwords in the database",
          "Validates TypeScript types at runtime",
        ],
        correctIndex: 1,
        explanation:
          "Browsers enforce the Same-Origin Policy; CORS response headers tell the browser which cross-origin requests are permitted.",
      },
      {
        id: "node-6",
        topic: "Async Error Handling",
        difficulty: "Intermediate",
        question: "What happens if an awaited call throws inside a route handler without try/catch in Express 4?",
        options: [
          "Express automatically retries the request 3 times",
          "The rejection goes unhandled and the request may hang unless caught or forwarded to next(err)",
          "It automatically returns a 404 response",
          "It converts the error into JSON automatically",
        ],
        correctIndex: 1,
        explanation:
          "Always wrap async operations in try/catch (or use Express 5 async error propagation + error middleware) to return structured error responses.",
      },
    ],
  },
  {
    id: "mongodb",
    skill: "MongoDB & Databases",
    description: "Document modeling, CRUD operations, indexing, and SQL vs. NoSQL tradeoffs.",
    questions: [
      {
        id: "db-1",
        topic: "Data Modeling",
        difficulty: "Beginner",
        question: "How does MongoDB store records?",
        options: [
          "As fixed-column rows inside relational tables",
          "As BSON/JSON-like documents inside collections",
          "As plain CSV files on disk",
          "As key-only strings with no nested structures",
        ],
        correctIndex: 1,
        explanation:
          "MongoDB is a document database storing flexible BSON documents grouped into collections.",
      },
      {
        id: "db-2",
        topic: "Indexing",
        difficulty: "Intermediate",
        question: "What is the primary tradeoff of adding many indexes to a database collection?",
        options: [
          "Reads become slower while writes become faster",
          "Filtered reads become faster, while writes and storage overhead increase",
          "Indexes prevent documents from having an _id field",
          "Indexes disable schema validation",
        ],
        correctIndex: 1,
        explanation:
          "Indexes speed up lookups and sorting, but every insert/update/delete must also update the index structures.",
      },
      {
        id: "db-3",
        topic: "Embedding vs Referencing",
        difficulty: "Intermediate",
        question: "When is embedding subdocuments usually preferred over referencing in MongoDB?",
        options: [
          "When data is small, bounded, and almost always read together with the parent document",
          "When a subdocument array grows unboundedly to millions of items",
          "When multiple unrelated collections need independent transactions on the sub-item",
          "Never; MongoDB does not support nested objects",
        ],
        correctIndex: 0,
        explanation:
          "Bounded one-to-few relationships read together benefit from embedding to avoid extra queries/lookups.",
      },
      {
        id: "db-4",
        topic: "Query Operators",
        difficulty: "Beginner",
        question: "Which MongoDB operator checks whether a field matches any value in a specified array?",
        options: ["$eq", "$in", "$push", "$set"],
        correctIndex: 1,
        explanation:
          "$in matches documents where the field value equals any value in the provided array.",
      },
      {
        id: "db-5",
        topic: "Aggregation Pipeline",
        difficulty: "Intermediate",
        question: "Which aggregation stage is used to calculate totals or averages per category?",
        options: ["$match", "$group", "$limit", "$unwind"],
        correctIndex: 1,
        explanation:
          "$group groups input documents by an _id expression and applies accumulator expressions such as $sum or $avg.",
      },
    ],
  },
  {
    id: "python-ai",
    skill: "Python & AI/ML",
    description: "Python foundations, data handling, ML evaluation, and LLM integration.",
    questions: [
      {
        id: "ai-q1",
        topic: "Model Evaluation",
        difficulty: "Intermediate",
        question: "Why can accuracy alone be misleading on an imbalanced classification dataset (e.g., 98% negative, 2% positive)?",
        options: [
          "Accuracy cannot be computed for binary tasks",
          "Predicting the majority class every time yields 98% accuracy while missing all positive cases",
          "Accuracy ignores true negatives",
          "Precision and recall are always equal to accuracy",
        ],
        correctIndex: 1,
        explanation:
          "For imbalanced classes, precision, recall, F1-score, and PR-AUC give a much clearer picture than raw accuracy.",
      },
      {
        id: "ai-q2",
        topic: "Overfitting",
        difficulty: "Beginner",
        question: "What indicates that a machine learning model is overfitting?",
        options: [
          "High error on both training and validation sets",
          "Very low error on training data but noticeably higher error on unseen validation data",
          "Training completes too quickly",
          "The dataset has too few features",
        ],
        correctIndex: 1,
        explanation:
          "Overfitting occurs when a model memorizes noise in the training set and fails to generalize to unseen data.",
      },
      {
        id: "ai-q3",
        topic: "LLM Prompting & JSON",
        difficulty: "Intermediate",
        question: "What is the benefit of configuring structured JSON output when calling a hosted AI model such as Cloudflare Workers AI?",
        options: [
          "It guarantees the model never needs an API key",
          "It instructs the model to emit valid JSON so backend code can parse fields reliably",
          "It trains the model on your local database",
          "It removes the need for server-side input validation",
        ],
        correctIndex: 1,
        explanation:
          "Structured JSON output reduces formatting drift and makes programmatic parsing in REST APIs much more reliable.",
      },
      {
        id: "ai-q4",
        topic: "RAG Architecture",
        difficulty: "Intermediate",
        question: "What problem does Retrieval-Augmented Generation (RAG) primarily address?",
        options: [
          "Making CSS animations smoother",
          "Grounding LLM responses with relevant external/private facts retrieved at query time",
          "Compiling Python into C++",
          "Replacing databases with localStorage",
        ],
        correctIndex: 1,
        explanation:
          "RAG retrieves relevant context chunks (e.g., docs or knowledge base entries) and supplies them in the prompt to reduce hallucinations.",
      },
      {
        id: "ai-q5",
        topic: "Python Data Structures",
        difficulty: "Beginner",
        question: "Which Python built-in structure provides O(1) average-time membership testing (x in collection)?",
        options: ["list", "tuple", "set", "str"],
        correctIndex: 2,
        explanation:
          "Sets (and dict keys) use hash tables, providing average O(1) lookup compared to O(n) linear scan on lists/tuples.",
      },
    ],
  },
  {
    id: "dsa-git",
    skill: "DSA & Git",
    description: "Algorithmic complexity, core data structures, and Git version control.",
    questions: [
      {
        id: "dg-1",
        topic: "Time Complexity",
        difficulty: "Beginner",
        question: "What is the worst-case time complexity of binary search on a sorted array of size n?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        correctIndex: 1,
        explanation:
          "Binary search halves the search interval on each comparison, yielding O(log n) worst-case time.",
      },
      {
        id: "dg-2",
        topic: "Data Structures",
        difficulty: "Beginner",
        question: "Which data structure operates in FIFO (First-In, First-Out) order?",
        options: ["Stack", "Queue", "Binary Search Tree", "Hash Map"],
        correctIndex: 1,
        explanation:
          "A queue dequeues elements in the exact order they were enqueued (FIFO), whereas a stack is LIFO.",
      },
      {
        id: "dg-3",
        topic: "Graph Traversal",
        difficulty: "Intermediate",
        question: "Which traversal naturally finds the shortest path (fewest edges) in an unweighted graph?",
        options: [
          "Depth-First Search (DFS)",
          "Breadth-First Search (BFS)",
          "In-order tree traversal",
          "QuickSort partitioning",
        ],
        correctIndex: 1,
        explanation:
          "BFS explores nodes layer by layer in increasing distance from the source, guaranteeing the fewest-edge path first.",
      },
      {
        id: "dg-4",
        topic: "Git Workflow",
        difficulty: "Beginner",
        question: "What does `git status` show you?",
        options: [
          "The complete diff of every commit in history",
          "The current branch and which files are modified, staged, or untracked",
          "Remote GitHub pull request comments",
          "Installed npm packages",
        ],
        correctIndex: 1,
        explanation:
          "git status inspects the working tree and staging area relative to HEAD.",
      },
      {
        id: "dg-5",
        topic: "Git Branching",
        difficulty: "Intermediate",
        question: "Why should teams develop features on dedicated branches instead of committing directly to main?",
        options: [
          "To keep main stable, isolate changes, and enable code review via pull requests",
          "Because Git only allows 5 commits on main",
          "To avoid writing commit messages",
          "Because main cannot store JavaScript files",
        ],
        correctIndex: 0,
        explanation:
          "Feature branches isolate work-in-progress and support peer review and automated CI checks before merging.",
      },
    ],
  },
  {
    id: "devops",
    skill: "DevOps & Docker",
    description: "Containers, CI/CD pipelines, Linux basics, and cloud deployment.",
    questions: [
      {
        id: "do-q1",
        topic: "Docker Concepts",
        difficulty: "Beginner",
        question: "What is the relationship between a Docker image and a Docker container?",
        options: [
          "An image is a read-only template; a container is a running instance of an image",
          "A container is a blueprint used to compile an image",
          "They are identical terms for a virtual machine",
          "Images only run in the browser",
        ],
        correctIndex: 0,
        explanation:
          "Docker images are immutable snapshots of filesystem layers and configuration; containers are runnable instances created from images.",
      },
      {
        id: "do-q2",
        topic: "CI/CD",
        difficulty: "Beginner",
        question: "What is the primary goal of Continuous Integration (CI)?",
        options: [
          "Manually copying build files to production via FTP",
          "Automatically building and running tests on code changes to catch issues early",
          "Replacing Git with cloud storage",
          "Disabling linting during development",
        ],
        correctIndex: 1,
        explanation:
          "CI verifies every commit or pull request via automated builds, linters, and test suites.",
      },
      {
        id: "do-q3",
        topic: "Environment Configuration",
        difficulty: "Intermediate",
        question: "How should environment-specific settings (ports, database URLs, API keys) be supplied to containers?",
        options: [
          "Hardcoded inside source files committed to Git",
          "Injected at runtime via environment variables or secret managers",
          "Written into CSS files",
          "Stored inside client/public/favicon.svg",
        ],
        correctIndex: 1,
        explanation:
          "Externalizing config via environment variables follows Twelve-Factor App principles and keeps secrets out of version control.",
      },
      {
        id: "do-q4",
        topic: "HTTP & Reverse Proxies",
        difficulty: "Intermediate",
        question: "Why is Nginx commonly placed in front of a Node.js backend in production?",
        options: [
          "To terminate TLS/HTTPS, serve static assets efficiently, and reverse-proxy API traffic",
          "Because Node.js cannot parse JSON",
          "To compile React JSX on the fly",
          "To replace MongoDB",
        ],
        correctIndex: 0,
        explanation:
          "A reverse proxy handles TLS termination, compression, caching, rate limiting, and routing cleanly in front of app servers.",
      },
      {
        id: "do-q5",
        topic: "Health Checks",
        difficulty: "Beginner",
        question: "Why do production services expose an endpoint such as GET /api/health?",
        options: [
          "So load balancers and orchestrators can verify the service is alive and ready for traffic",
          "To reset all user passwords",
          "To expose .env secrets to the frontend",
          "To bypass authentication checks",
        ],
        correctIndex: 0,
        explanation:
          "Health endpoints let orchestrators (Docker, Kubernetes, cloud load balancers) detect unhealthy instances automatically.",
      },
    ],
  },
];
