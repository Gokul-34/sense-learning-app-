export const COURSES = [
  {
    id: "html-css-basics",
    title: "HTML, CSS, and Javascript for Web Developers",
    provider: "Johns Hopkins University",
    category: "Computer Science",
    bannerClass: "banner-cs",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.8",
    summary: "Learn how to build clean web pages from scratch using semantic HTML, CSS layout, and basic JavaScript.",
    description: "In this course, you will learn the core building blocks of the web. You will structure pages with HTML, style layouts with CSS Flexbox and Grid, and add simple interactivity with JavaScript.",
    skills: ["HTML5", "CSS3", "Responsive Design", "JavaScript"],
    lessons: [
      "1. Structure of an HTML document",
      "2. Styling text, boxes, and colors with CSS",
      "3. Page layout with Flexbox and Grid",
      "4. Selecting elements and handling clicks in JS"
    ]
  },
  {
    id: "python-everybody",
    title: "Programming for Everybody (Python)",
    provider: "University of Michigan",
    category: "Computer Science",
    bannerClass: "banner-cs",
    level: "Beginner",
    duration: "5 weeks",
    rating: "4.9",
    summary: "Start programming from zero using Python variables, loops, functions, and simple data structures.",
    description: "Designed for beginners with no prior coding experience, this course covers the basics of writing Python programs to solve everyday problems and work with files.",
    skills: ["Python", "Loops & Functions", "Problem Solving", "File Handling"],
    lessons: [
      "1. Installing Python and writing your first script",
      "2. Variables, expressions, and conditionals",
      "3. Writing reusable functions",
      "4. Lists, dictionaries, and reading text files"
    ]
  },
  {
    id: "data-analytics-intro",
    title: "Foundations of Data Analytics",
    provider: "Google",
    category: "Data Science",
    bannerClass: "banner-ds",
    level: "Beginner",
    duration: "6 weeks",
    rating: "4.8",
    summary: "Understand how spreadsheets, SQL queries, and clean charts turn raw numbers into clear answers.",
    description: "Explore the data analysis lifecycle: asking good questions, cleaning messy datasets, writing basic SQL queries, and summarizing findings clearly.",
    skills: ["Spreadsheets", "SQL Basics", "Data Cleaning", "Data Storytelling"],
    lessons: [
      "1. How data analysts frame questions",
      "2. Cleaning and sorting tables in spreadsheets",
      "3. Writing SELECT and WHERE queries in SQL",
      "4. Presenting clear summaries without clutter"
    ]
  },
  {
    id: "machine-learning-intro",
    title: "Supervised Machine Learning Basics",
    provider: "Stanford Online",
    category: "Data Science",
    bannerClass: "banner-ds",
    level: "Intermediate",
    duration: "6 weeks",
    rating: "4.9",
    summary: "Build intuition for regression, classification, and model evaluation using practical examples.",
    description: "Learn how supervised learning models make predictions from labeled data, how gradient descent works, and how to test whether a model generalizes well.",
    skills: ["Linear Regression", "Classification", "Model Evaluation", "Python"],
    lessons: [
      "1. What is supervised learning?",
      "2. Linear regression and cost functions",
      "3. Logistic regression for classification",
      "4. Avoiding overfitting with train/test splits"
    ]
  },
  {
    id: "project-management-101",
    title: "Foundations of Project Management",
    provider: "Google",
    category: "Business",
    bannerClass: "banner-biz",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.7",
    summary: "Plan project timelines, define clear milestones, and keep small teams organized from kickoff to delivery.",
    description: "Discover how to scope projects, manage risks, run concise status check-ins, and compare traditional waterfall planning with agile sprints.",
    skills: ["Planning", "Agile Basics", "Risk Tracking", "Communication"],
    lessons: [
      "1. Defining scope and realistic goals",
      "2. Breaking work into milestones",
      "3. Agile sprints vs. waterfall schedules",
      "4. Closing projects and reviewing lessons learned"
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Content Strategy",
    provider: "University of Illinois",
    category: "Business",
    bannerClass: "banner-biz",
    level: "Intermediate",
    duration: "5 weeks",
    rating: "4.6",
    summary: "Learn how search visibility, clear writing, and simple campaign metrics help products reach people.",
    description: "A practical introduction to understanding audiences, improving search rankings, structuring landing pages, and measuring conversion rates.",
    skills: ["SEO", "Content Writing", "Analytics", "Campaign Planning"],
    lessons: [
      "1. Understanding your audience and value message",
      "2. Search engine fundamentals and keywords",
      "3. Writing clear landing pages",
      "4. Reading traffic and conversion numbers"
    ]
  },
  {
    id: "ui-ux-design",
    title: "Introduction to UI and UX Design",
    provider: "CalArts",
    category: "Design",
    bannerClass: "banner-des",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.8",
    summary: "Design easy-to-use interfaces with clear hierarchy, readable typography, and simple wireframes.",
    description: "Focus on usability over decoration. Learn how spacing, contrast, alignment, and simple user flows make websites and apps feel effortless.",
    skills: ["Wireframing", "Typography", "Visual Hierarchy", "Usability"],
    lessons: [
      "1. Good vs. confusing user flows",
      "2. Sketching low-fidelity wireframes",
      "3. Typography, contrast, and spacing",
      "4. Testing a prototype with real users"
    ]
  },
  {
    id: "accessibility-design",
    title: "Designing Accessible Web Interfaces",
    provider: "University of Southampton",
    category: "Design",
    bannerClass: "banner-des",
    level: "Intermediate",
    duration: "3 weeks",
    rating: "4.7",
    summary: "Make web pages usable for everyone with keyboard navigation, readable contrast, and clear labels.",
    description: "Learn practical accessibility habits that improve every site: semantic headings, focus states, form labels, and color-contrast checks.",
    skills: ["Accessibility", "Keyboard Navigation", "Color Contrast", "Forms"],
    lessons: [
      "1. Why semantic HTML matters for screen readers",
      "2. Designing clear focus states and keyboard flows",
      "3. Checking text contrast and readable sizing",
      "4. Writing helpful form labels and error messages"
    ]
  }
];

export const LEARNING_PATHS = [
  {
    id: "web-dev-path",
    title: "Web Developer Foundation",
    bannerClass: "banner-cs",
    tag: "Computer Science",
    summary: "Start from basic HTML/CSS and add core programming skills for building modern websites.",
    courseIds: ["html-css-basics", "python-everybody"]
  },
  {
    id: "data-analyst-path",
    title: "Data & Machine Learning Starter",
    bannerClass: "banner-ds",
    tag: "Data Science",
    summary: "Learn how to clean and query data before stepping into introductory machine learning.",
    courseIds: ["data-analytics-intro", "machine-learning-intro"]
  },
  {
    id: "product-design-path",
    title: "Product Design & Delivery",
    bannerClass: "banner-des",
    tag: "Design & Business",
    summary: "Combine user interface basics, accessibility habits, and structured project planning.",
    courseIds: ["ui-ux-design", "accessibility-design", "project-management-101"]
  }
];

export const AVATAR_GRADIENTS = [
  { id: "sapphire", label: "Sapphire", value: "linear-gradient(135deg, #2563eb, #7c3aed)" },
  { id: "emerald", label: "Emerald", value: "linear-gradient(135deg, #059669, #06b6d4)" },
  { id: "sunset", label: "Sunset", value: "linear-gradient(135deg, #f97316, #ec4899)" },
  { id: "indigo", label: "Midnight", value: "linear-gradient(135deg, #312e81, #2563eb)" }
];

export const DEFAULT_PROFILE = {
  name: "Ajay Kumar",
  role: "Lifelong Learner",
  email: "ajay@sense.edu",
  avatarGradient: AVATAR_GRADIENTS[0].value,
  dailyGoal: "30 min/day",
  focusTrack: "All",
  signedIn: true
};

export const STORAGE_KEYS = {
  THEME: "sense_theme",
  PROFILE: "sense_user_profile",
  ACTIVITY: "sense_activity_log",
  ENROLLED: "sense_enrolled_courses",
  PROGRESS: "sense_lesson_progress"
};
