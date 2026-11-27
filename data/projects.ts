import type { Project } from "@/types";

/**
 * Project data lives here. To add a new project, append a new entry.
 * Slugs must be unique and used for routing: /projects/<slug>
 */
export const projects: Project[] = [
  // 1 ─ Physical AI & Humanoid Robotics Textbook
  {
    slug: "physical-ai-humanoid-robotics-textbook",
    title: "Physical AI & Humanoid Robotics Textbook",
    shortDescription:
      "AI-powered educational platform covering Physical AI and Humanoid Robotics — ROS 2, simulation, NVIDIA Isaac, and Vision-Language-Action systems.",
    category: "ai",
    categories: ["ai", "genai", "fullstack", "backend"],
    technologies: [
      "Docusaurus",
      "React",
      "Python",
      "FastAPI",
      "Qdrant",
      "Neon PostgreSQL",
      "Gemini",
      "RAG",
      "Embeddings",
    ],
    featured: true,
    status: "live",
    date: "2025-09-01",
    thumbnail: {
      src: "/projects/physical-ai-cover.png",
      alt: "Physical AI & Humanoid Robotics Textbook cover",
      width: 1280,
      height: 720,
    },
    hero: {
      src: "/projects/physical-ai-cover.png",
      alt: "Physical AI textbook hero",
      width: 1600,
      height: 900,
    },
    gallery: [
      { src: "/projects/physical-ai-cover.png", alt: "Course catalog", width: 1280, height: 720 },
    ],
    links: [
      { label: "Live Demo", href: "https://hakathon-ai-book.vercel.app/", type: "demo" },
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Hakathon-Physical-AI-Humanoid-TextBook", type: "github" },
      { label: "Documentation", href: "#", type: "docs" },
      { label: "Case Study", href: "/projects/physical-ai-humanoid-robotics-textbook", type: "case-study" },
    ],
    overview:
      "An AI-powered textbook platform that delivers structured, queryable content on Physical AI and Humanoid Robotics. The textbook is paired with a RAG-based assistant that grounds answers in the official curriculum.",
    problem:
      "Physical AI is a fast-moving field with sparse, fragmented learning material. Learners struggle to find trustworthy, structured explanations of ROS 2, simulation pipelines, and VLA systems, and conventional Q&A is generic.",
    solution:
      "A Docusaurus-based textbook combined with a FastAPI backend that ingests the curriculum, generates embeddings, stores them in Qdrant, and serves a RAG chatbot powered by Gemini. The assistant cites the modules it pulls from so answers stay grounded.",
    features: [
      "Structured curriculum across ROS 2, Gazebo/Unity simulation, NVIDIA Isaac, and VLA systems",
      "RAG assistant that answers learner questions with citations",
      "Module-aware embeddings stored in Qdrant for semantic retrieval",
      "FastAPI backend with rate limiting and a typed contract",
      "Neon PostgreSQL for user progress, bookmarks, and analytics",
      "Themed documentation experience with code samples and diagrams",
    ],
    architecture:
      "User → Docusaurus frontend → FastAPI chat endpoint → Retrieval (Qdrant) → Context assembly → Gemini LLM → Streamed response. Curriculum ingestion pipeline parses Markdown/Notebooks → chunker → embeddings → Qdrant. Progress events → Neon PostgreSQL.",
    process:
      "Started with a content audit to identify the canonical modules. Chose Docusaurus for the long-form reading experience and FastAPI for the chat backend to keep concerns separated. Implemented a typed Pydantic contract between the assistant and the front end and used Gemini for both chat and embeddings to keep the stack consistent.",
    challenges:
      "Chunking the curriculum without breaking diagram references, handling multi-modal figures inside Markdown, and keeping retrieval latency low while preserving citation quality were the main technical hurdles.",
    results:
      "Established a working end-to-end RAG loop on the textbook corpus. The platform is currently used as a personal study environment and the foundation for further Physical AI experimentation.",
    lessons:
      "Cited retrieval is more important than raw model quality for technical content. Tightly typed contracts between the front and back end made iteration much faster.",
  },

  // 2 ─ Next.js Todo Application
  {
    slug: "nextjs-todo-application",
    title: "Next.js Todo Application",
    shortDescription:
      "A modern, accessible todo app built with Next.js, React, and TypeScript — keyboard-first and persistent in the browser.",
    category: "web",
    categories: ["web", "frontend", "fullstack"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "live",
    date: "2025-05-20",
    thumbnail: {
      src: "/projects/todo-cover.png",
      alt: "Next.js Todo application preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "Live Demo", href: "https://todosphere-app-233.vercel.app/", type: "demo" },
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Hakathon-2-Todo-App", type: "github" },
      { label: "Case Study", href: "/projects/nextjs-todo-application", type: "case-study" },
    ],
    overview:
      "A small but well-crafted todo app demonstrating modern Next.js App Router patterns, accessibility, and state persistence.",
    problem:
      "Most todo apps either oversimplify or over-engineer. The goal was to ship a focused app that demonstrates production-quality Next.js patterns.",
    solution:
      "A Next.js App Router project with route handlers, server actions, and a typed client store. State persists in localStorage with a clean storage adapter.",
    features: [
      "Add, edit, complete, and delete tasks",
      "Filter by status and due date",
      "Keyboard shortcuts",
      "Persistent storage",
      "Accessible form and list semantics",
    ],
    process:
      "Built around the App Router from day one to validate server-action ergonomics. Kept the styling system small and reusable.",
    challenges:
      "Balancing the App Router's server-first model with a snappy interactive UI without over-fetching.",
    results:
      "A polished reference project for modern Next.js patterns. Used as a personal baseline for future apps.",
    lessons:
      "A small app is a great place to test the full Next.js surface — routing, server actions, metadata, and accessibility all in one place.",
  },

  // 3 ─ Cyberpunk Unit Converter
  {
    slug: "cyberpunk-unit-converter",
    title: "Cyberpunk Unit Converter",
    shortDescription: "A sleek, futuristic unit converter with neon cyberpunk UI for Length, Weight, and Temperature.",
    category: "python",
    categories: ["python", "web", "streamlit"],
    technologies: ["Python", "Streamlit", "Vercel"],
    status: "live",
    date: "2025-04-10",
    thumbnail: {
      src: "/projects/cyberpunk-converter.png",
      alt: "Cyberpunk Unit Converter interface",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "Live Demo", href: "https://cyberpunk-unit-converter-app.streamlit.app/", type: "demo" },
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Cyberpunk-Unit-Converter", type: "github" },
    ],
    overview: "A visually striking unit conversion tool with a cyberpunk-themed interface, offering precise conversions for Length, Weight, and Temperature units.",
    problem: "Most unit converters have bland interfaces. This project combines utility with a unique, immersive visual experience.",
    solution: "Built with Streamlit for rapid development, featuring custom CSS for neon effects and a dark-themed UI. Hosted on Vercel for reliable deployment.",
    features: [
      "Cyberpunk-themed neon visual design",
      "Instant conversions for Length (m/ft/km/mi), Weight (kg/lb/g/oz), Temperature (°C/°F/K)",
      "Responsive web interface",
      "Precision calculations with error handling",
      "Streamlit-powered backend with Python logic",
    ],
    architecture: "Streamlit app → Python conversion functions → Vercel hosting. The frontend uses custom CSS for styling, while the backend handles unit math.",
    process: "Designed the UI with cyberpunk aesthetics, implemented conversion formulas in Python, and deployed via Streamlit/Vercel. Focused on both functionality and visual appeal.",
    challenges: "Balancing complex UI styling with Streamlit's component limitations. Ensuring accurate conversions across all units.",
    results: "A functional, visually unique tool that demonstrates Streamlit's capabilities for styled applications.",
    lessons: "Thematic design significantly enhances user engagement. Streamlit allows rapid prototyping but requires workarounds for custom styling.",
  },

  // 4 ─ Password Strength Meter
  {
    slug: "password-strength-meter",
    title: "Password Strength Meter",
    shortDescription: "A Streamlit app that evaluates password security in real-time with improvement suggestions.",
    category: "python",
    categories: ["python", "streamlit", "security"],
    technologies: ["Python", "Streamlit", "Vercel"],
    status: "live",
    date: "2025-03-15",
    thumbnail: {
      src: "/projects/password-strength-meter.svg",
      alt: "Password Strength Meter interface",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "Live Demo", href: "https://password-strength-meter23.streamlit.app/", type: "demo" },
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Password-Strength-Meter/tree/root", type: "github" },
    ],
    overview: "An interactive tool that analyzes password strength based on length, character diversity, and complexity, providing instant feedback and security recommendations.",
    problem: "Weak passwords remain a major security vulnerability. Users need immediate, actionable guidance to create stronger passwords.",
    solution: "Built with Streamlit for rapid development, this app uses Python to evaluate passwords against multiple criteria and suggest improvements in real-time.",
    features: [
      "Real-time password analysis",
      "Strength scoring (Weak/Medium/Strong)",
      "Character diversity checks (uppercase, lowercase, numbers, symbols)",
      "Instant improvement suggestions",
      "Interactive Streamlit interface",
      "Security best practices guidance",
    ],
    architecture: "Streamlit frontend → Python evaluation logic → Vercel hosting. Password checks performed client-side for security.",
    process: "Designed evaluation criteria based on security standards, implemented checks in Python, and built the Streamlit UI for real-time feedback. Focused on clear visual indicators.",
    challenges: "Balancing accurate security assessment with user-friendly feedback. Ensuring client-side execution for sensitive input.",
    results: "Provides users with immediate password security insights. Demonstrates Streamlit's suitability for interactive security tools.",
    lessons: "Real-time feedback significantly improves user experience. Security tools require careful design to avoid exposing sensitive data.",
  },

  // 5 ─ Growth Mindset Challenge App
  {
    slug: "growth-mindset-challenge",
    title: "Growth Mindset Challenge App",
    shortDescription: "A Python-based personal development tool promoting growth mindset principles through daily challenges.",
    category: "python",
    categories: ["python", "streamlit", "personal-development"],
    technologies: ["Python", "Streamlit", "Vercel"],
    status: "live",
    date: "2025-02-20",
    thumbnail: {
      src: "/projects/growth-mindset.svg",
      alt: "Growth Mindset Challenge App interface",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "Live Demo", href: "https://growthmindsetchallenge-app.streamlit.app/", type: "demo" },
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Growth_Mindset_Challenge.App", type: "github" },
    ],
    overview: "An interactive application designed to foster a growth mindset through daily challenges, reflective prompts, and progress tracking.",
    problem: "Many people struggle with self-improvement due to fixed mindset habits. This app provides structured guidance to build growth-oriented thinking.",
    solution: "Built with Streamlit for accessibility, featuring Python-powered challenge generation and progress tracking. Hosted on Vercel for reliability.",
    features: [
      "Daily personalized growth challenges",
      "Progress tracking dashboard",
      "Reflective journaling prompts",
      "Mindset assessment quizzes",
      "Achievement badges and milestones",
      "Streamlit-based interactive UI",
    ],
    architecture: "Streamlit frontend → Python challenge logic → Vercel hosting. Data stored locally in-memory (or add persistent storage).",
    process: "Designed challenge framework based on growth mindset research, implemented in Python, and deployed via Streamlit/Vercel. Focused on user engagement through gamification.",
    challenges: "Creating engaging daily content, balancing simplicity with effectiveness, and ensuring user privacy without persistent storage.",
    results: "Provides users with a structured personal development tool. Demonstrates Streamlit's potential for lightweight productivity apps.",
    lessons: "User engagement depends on content quality and consistency. Streamlit enables rapid prototyping but requires creative solutions for state management.",
  },

  // 6 ─ Personal Library Manager
  {
    slug: "personal-library-manager",
    title: "Personal Library Manager",
    shortDescription:
      "A Python + Streamlit application to manage a personal book library: add, search, update and track reading status.",
    category: "python",
    categories: ["python"],
    technologies: ["Python", "Streamlit"],
    status: "live",
    date: "2025-03-10",
    thumbnail: {
      src: "/projects/personal-library.svg",
      alt: "Personal Library Manager preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Personal-Library-Manager", type: "github" },
      { label: "Case Study", href: "/projects/personal-library-manager", type: "case-study" },
    ],
    overview:
      "A lightweight Streamlit app to track a personal reading library with search, status, and simple analytics.",
    problem:
      "Tracking reading lists across notes apps and spreadsheets is messy. A focused tool is faster and easier to maintain.",
    solution:
      "A Streamlit UI backed by a small Python data layer that supports add, edit, search, and status tracking, with CSV export for portability.",
    features: [
      "Add and edit books with title, author, genre, and status",
      "Fast search across the library",
      "Reading status: to-read, reading, finished, paused",
      "CSV export",
      "Minimal, distraction-free UI",
    ],
    process:
      "Started as a CLI helper, then rebuilt the UI in Streamlit to keep the surface area small while improving usability.",
    architecture:
      "Streamlit frontend → Python data layer (in-memory list / JSON file) → CSV export. All state managed within Streamlit session_state to avoid external dependencies.",
    challenges:
      "Keeping state consistent across Streamlit reruns without a heavy ORM was the main design decision.",
    results:
      "An actively used personal tool. Easy to extend with new fields and visualizations.",
    lessons:
      "Streamlit rewards small, focused apps. Keeping the data layer in plain Python made it easy to add CSV import later.",
  },

  // 7 ─ Python Hangman Game
  {
    slug: "python-hangman-game",
    title: "Python Hangman Game",
    shortDescription:
      "An interactive CLI-based Hangman game built in Python featuring random word selection, input validation, and attempt tracking.",
    category: "python",
    categories: ["python", "cli"],
    technologies: ["Python", "CLI"],
    status: "live",
    date: "2025-03-06",
    thumbnail: {
      src: "/projects/hangman-game.svg",
      alt: "Python Hangman Game preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Project_5-Hangman_Project/tree/root", type: "github" },
      { label: "Case Study", href: "/projects/python-hangman-game", type: "case-study" },
    ],
    overview:
      "A classic word-guessing Hangman game built with Python CLI. Features random word selection from a word bank, input validation, remaining attempt tracking, and interactive feedback.",
    problem:
      "Understanding control flow, loops, state management, and user input validation is essential when learning core Python.",
    solution:
      "Built a clean interactive terminal program using Python's built-in libraries (random) and robust state tracking for guessed letters and remaining lives.",
    features: [
      "Random word selection from predefined categories",
      "Real-time visual word masking (blanks & revealed letters)",
      "Alphabet-only single character input validation",
      "Duplicate guess prevention",
      "Interactive attempt tracking & game over / victory conditions",
    ],
    architecture:
      "CLI interface → Python input validation loop → State updates (guessed_letters, attempts) → Terminal output feedback.",
    process:
      "Designed as part of the GIAIC AI-101 Python curriculum to master interactive command-line application structure and logic flow.",
    challenges:
      "Handling edge cases like repeated guesses, multi-character entries, and invalid symbols cleanly without crashing the game loop.",
    results:
      "A bug-free, fully functional terminal game that demonstrates solid core Python programming fundamentals.",
    lessons:
      "Input validation and clean state representation are crucial for user-friendly CLI applications.",
  },

  // 8 ─ Rock Paper Scissors Game
  {
    slug: "rock-paper-scissors-game",
    title: "Rock Paper Scissors Game",
    shortDescription:
      "A Python command-line game that lets users play the classic Rock Paper Scissors against the computer with score tracking.",
    category: "python",
    categories: ["python", "cli"],
    technologies: ["Python", "CLI"],
    status: "live",
    date: "2025-03-05",
    thumbnail: {
      src: "/projects/rock-paper-scissors.svg",
      alt: "Rock Paper Scissors Game preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Project_4-Rock_paper_scissors_Project/tree/root", type: "github" },
      { label: "Case Study", href: "/projects/rock-paper-scissors-game", type: "case-study" },
    ],
    overview:
      "An interactive terminal-based implementation of Rock Paper Scissors. The game features computer AI move generation, round-by-round score tracking, and input sanitization.",
    problem:
      "Building interactive logic that handles user choices and unpredictable computer behavior while maintaining a consistent game state.",
    solution:
      "Developed using Python's random module for computer moves and a structured while-loop to manage game flow, scoring, and replayability.",
    features: [
      "Interactive CLI interface with emoji feedback",
      "Randomized computer move generation",
      "Persistent score tracking during a session",
      "Case-insensitive input handling and validation",
      "Win/Loss/Tie logic based on classic game rules",
    ],
    architecture:
      "User Input → Logic Engine → Random Move Generator → Outcome Evaluator → Score Manager → Terminal UI.",
    process:
      "Created as a foundational Python project to practice conditional logic, loops, and user-driven application flow.",
    challenges:
      "Ensuring the game handles invalid inputs gracefully and provides clear feedback to the user after every round.",
    results:
      "A polished CLI tool that serves as an excellent example of procedural programming in Python.",
    lessons:
      "Simplicity in code often leads to the most robust user experiences, especially in command-line tools.",
  },

  // 9 ─ Mad Libs Game
  {
    slug: "mad-libs-game",
    title: "Mad Libs Word Game",
    shortDescription:
      "An entertaining Python command-line game where users supply custom words to generate hilarious fill-in-the-blank stories.",
    category: "python",
    categories: ["python", "cli"],
    technologies: ["Python", "CLI"],
    status: "live",
    date: "2025-03-04",
    thumbnail: {
      src: "/projects/mad-libs.svg",
      alt: "Mad Libs Game preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Project_1-Mad_libs_Game/tree/root", type: "github" },
      { label: "Case Study", href: "/projects/mad-libs-game", type: "case-study" },
    ],
    overview:
      "A Python terminal-based Mad Libs word game that prompts the player for various parts of speech (adjectives, nouns, verbs) and dynamically injects them into a pre-written narrative template.",
    problem:
      "Static text templates lack engagement. Creating an interactive program that takes raw user inputs and dynamically formats them into a cohesive story provides an enjoyable beginner Python exercise.",
    solution:
      "Built using Python string concatenation and formatted string literals (f-strings) to collect user inputs and construct amusing customized stories on the fly.",
    features: [
      "Dynamic string formatting with Python f-strings",
      "Interactive prompts for nouns, verbs, and adjectives",
      "Instant custom story generation",
      "Engaging CLI interface with clear instructions",
    ],
    architecture:
      "User Input Prompts → String Storage → Template Interpolation → Terminal Story Output.",
    process:
      "Built as an introductory Python assignment (GIAIC AI-101) to practice variables, input collection, and string manipulation.",
    challenges:
      "Formatting multi-line text strings cleanly in the terminal while ensuring user inputs fit seamlessly into the sentence structure.",
    results:
      "A fun and lighthearted terminal game that demonstrates basic string operations and user interaction in Python.",
    lessons:
      "F-strings and clean prompt structures make string interpolation in CLI apps extremely straightforward and readable.",
  },

  // 10 ─ Currency Converter
  {
    slug: "currency-converter",
    title: "Currency Converter",
    shortDescription:
      "A TypeScript-based CLI application to perform real-time currency conversion with an intuitive interactive menu.",
    category: "python",
    categories: ["python", "cli"],
    technologies: ["TypeScript", "Node.js", "CLI"],
    status: "live",
    date: "2025-02-15",
    thumbnail: {
      src: "/projects/currency-converter.svg",
      alt: "Currency Converter preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Currency_Converter", type: "github" },
      { label: "Case Study", href: "/projects/currency-converter", type: "case-study" },
    ],
    overview:
      "An interactive CLI tool that allows users to convert amounts between different currencies, supporting multiple currency pairs with easy-to-use inputs.",
    problem:
      "Manual currency conversion is slow and prone to errors. Users need a fast, automated way to calculate exchanges based on static or dynamic rates.",
    solution:
      "Developed a robust TypeScript application that leverages interactive CLI prompts to guide users through currency selection and amount entry, ensuring accurate and fast results.",
    features: [
      "Interactive CLI menu-driven interface",
      "Support for multiple currency pairs",
      "Real-time calculation logic",
      "Robust input handling for currency selection and amounts",
    ],
    architecture:
      "CLI CLI Interaction → Validation Engine → Conversion Logic → Result Output.",
    process:
      "Focused on building a clean and maintainable TypeScript codebase that emphasizes modular design for easy currency additions.",
    challenges:
      "Handling different input types and ensuring the conversion math remains consistent across multiple pairs.",
    results:
      "A fast and highly efficient tool that solves everyday conversion needs in a developer-friendly format.",
    lessons:
      "TypeScript's strict typing significantly improves code maintainability and reduces bugs in data-heavy CLI applications.",
  },

  // 11 ─ CLI Number Guessing Game
  {
    slug: "number-guessing-game",
    title: "CLI Number Guessing Game",
    shortDescription:
      "An addictive terminal-based game where the user attempts to guess a randomly generated number within a set of attempts.",
    category: "python",
    categories: ["python", "cli"],
    technologies: ["Python", "CLI"],
    status: "live",
    date: "2025-02-10",
    thumbnail: {
      src: "/projects/number-guessing.svg",
      alt: "Number Guessing Game preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Cli-Number-Guessing-Game", type: "github" },
      { label: "Case Study", href: "/projects/number-guessing-game", type: "case-study" },
    ],
    overview:
      "A classic number guessing challenge where the user must find a secret number picked by the system. The game provides clues (Too High/Too Low) and tracks remaining attempts.",
    problem:
      "Beginners often struggle with game loop logic and state management. Creating a game that manages attempts and provides user feedback is key to learning control flow.",
    solution:
      "Implemented using Python's random generator and loop structures, this game is designed to be highly responsive and user-friendly within the CLI environment.",
    features: [
      "Randomized secret number generation",
      "Interactive feedback (Too High/Too Low/Correct)",
      "Attempt counter and game-over logic",
      "Simple, distraction-free command-line interface",
    ],
    architecture:
      "Game Initialization → Loop(Input -> Evaluation -> Feedback) → Termination.",
    process:
      "Drafted as an interactive Python CLI project to practice logic flow and state management.",
    challenges:
      "Ensuring the loop terminates correctly under all conditions (win or loss) and giving the user clear hints for their next guess.",
    results:
      "A fully functional and fun game that demonstrates excellent control flow and input handling.",
    lessons:
      "Planning game logic before coding drastically simplifies state management for loop-based applications.",
  },

  // 12 ─ Simple Calculator
  {
    slug: "simple-calculator",
    title: "Simple Calculator",
    shortDescription:
      "A clean and functional web-based calculator built with TypeScript, featuring a modern UI with standard arithmetic operations.",
    category: "web",
    categories: ["web", "frontend", "typescript"],
    technologies: ["TypeScript", "HTML", "CSS"],
    status: "live",
    date: "2025-01-20",
    thumbnail: {
      src: "/projects/simple-calculator.svg",
      alt: "Simple Calculator preview",
      width: 1280,
      height: 720,
    },
    links: [
      { label: "GitHub", href: "https://github.com/MuhammadSufiyan23/Simple-Calculator", type: "github" },
      { label: "Case Study", href: "/projects/simple-calculator", type: "case-study" },
    ],
    overview:
      "A fully responsive web calculator that performs basic arithmetic operations (addition, subtraction, multiplication, division) with a sleek, modern interface.",
    problem:
      "Building a calculator from scratch is a classic exercise in handling user input, state management, and DOM manipulation. This project demonstrates proficiency in frontend development with TypeScript.",
    solution:
      "Built using vanilla TypeScript with a modular approach. The UI is styled with CSS Grid for a clean layout, and the logic handles edge cases like division by zero and decimal precision.",
    features: [
      "Standard arithmetic operations (+, -, ×, ÷)",
      "Clear and toggle sign (±) functionality",
      "Percentage calculation",
      "Responsive design for mobile and desktop",
      "Clean TypeScript implementation with type safety",
    ],
    architecture:
      "User Interaction (DOM Events) → Input Parser → Calculation Engine → UI Update.",
    process:
      "Designed the UI layout first using CSS Grid, then implemented the calculation logic in TypeScript with strict typing. Focused on accessibility and responsive behavior.",
    challenges:
      "Managing floating-point precision in JavaScript/TypeScript and handling rapid user input without UI glitches.",
    results:
      "A polished, bug-free calculator that serves as a strong demonstration of frontend fundamentals and TypeScript proficiency.",
    lessons:
      "TypeScript catches edge cases at compile time that would otherwise surface as runtime bugs in plain JavaScript. Modular logic separation makes UI updates painless.",
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getAllProjectSlugs = (): string[] => projects.map((p) => p.slug);

export const getFeaturedProjects = (): Project[] => projects.filter((p) => p.featured);

export const getProjectCategories = (): string[] => {
  const set = new Set<string>();
  projects.forEach((p) => {
    set.add(p.category);
    p.categories?.forEach((c) => set.add(c));
  });
  return Array.from(set);
};