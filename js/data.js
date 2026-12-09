/* ==========================================================================
   Sense Learning Platform — Comprehensive Catalog, Syllabus, Degrees & Career Data
   ========================================================================== */

window.SenseData = (function () {
  const PARTNERS = [
    {
      id: "Google",
      name: "Google",
      svg: `<svg width="102" height="32" viewBox="0 0 110 34" aria-label="Google"><text x="6" y="24" font-family="Source Sans 3, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="-0.5"><tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan></text></svg>`
    },
    {
      id: "IBM",
      name: "IBM",
      svg: `<svg width="78" height="32" viewBox="0 0 80 34" aria-label="IBM"><text x="10" y="24" font-family="Georgia, serif" font-size="22" font-weight="800" fill="#054ADA" letter-spacing="2">IBM</text></svg>`
    },
    {
      id: "Stanford Online",
      name: "Stanford Online",
      svg: `<svg width="136" height="32" viewBox="0 0 144 34" aria-label="Stanford"><text x="4" y="23" font-family="Source Serif 4, Georgia, serif" font-size="19" font-weight="700" fill="#8C1515">Stanford</text><text x="86" y="23" font-family="Source Sans 3, sans-serif" font-size="13" font-weight="600" fill="#4D4F53">Online</text></svg>`
    },
    {
      id: "University of Michigan",
      name: "University of Michigan",
      svg: `<svg width="138" height="32" viewBox="0 0 148 34" aria-label="Michigan"><rect x="4" y="6" width="22" height="22" rx="3" fill="#00274C"/><text x="9" y="23" font-family="Georgia, serif" font-size="16" font-weight="800" fill="#FFCB05">M</text><text x="33" y="22" font-family="Source Sans 3, sans-serif" font-size="14" font-weight="700" fill="#00274C">MICHIGAN</text></svg>`
    },
    {
      id: "Meta",
      name: "Meta",
      svg: `<svg width="88" height="32" viewBox="0 0 94 34" aria-label="Meta"><path d="M12 22c-3.2 0-5-2.6-5-5.6 0-3.3 2.1-6.4 5-6.4 2.3 0 3.9 1.9 5.5 4.5l1.2 2c1.6 2.6 3 4.5 5 4.5 2.4 0 3.8-2 3.8-4.5 0-2.7-1.6-4.5-3.8-4.5-1.5 0-2.7.9-4 2.7" fill="none" stroke="#0064E0" stroke-width="2.6" stroke-linecap="round"/><text x="34" y="23" font-family="Source Sans 3, sans-serif" font-size="18" font-weight="700" fill="#1C2B33">Meta</text></svg>`
    },
    {
      id: "DeepLearning.AI",
      name: "DeepLearning.AI",
      svg: `<svg width="146" height="32" viewBox="0 0 156 34" aria-label="DeepLearning.AI"><circle cx="15" cy="17" r="9" fill="#EF4444" opacity="0.9"/><circle cx="21" cy="17" r="9" fill="#3B82F6" opacity="0.75"/><text x="36" y="22" font-family="Source Sans 3, sans-serif" font-size="14" font-weight="700" fill="#1F2937">DeepLearning.AI</text></svg>`
    },
    {
      id: "Yale",
      name: "Yale",
      svg: `<svg width="78" height="32" viewBox="0 0 84 34" aria-label="Yale"><text x="12" y="24" font-family="Source Serif 4, Georgia, serif" font-size="22" font-weight="700" fill="#00356B">Yale</text></svg>`
    },
    {
      id: "Imperial College",
      name: "Imperial College London",
      svg: `<svg width="136" height="32" viewBox="0 0 144 34" aria-label="Imperial"><text x="6" y="23" font-family="Source Sans 3, sans-serif" font-size="15" font-weight="800" letter-spacing="1.2" fill="#003E74">IMPERIAL</text><text x="86" y="23" font-family="Source Sans 3, sans-serif" font-size="12" font-weight="600" fill="#52575C">LONDON</text></svg>`
    }
  ];

  const EXPLORE_DOMAINS = [
    {
      id: "Data Science",
      label: "Data Science",
      roles: ["Data Analyst", "Data Scientist", "Machine Learning Engineer", "Business Intelligence Analyst"],
      skills: ["Python", "SQL", "Machine Learning", "Tableau", "Statistical Analysis", "Generative AI"],
      featuredIds: ["google-data-analytics", "ml-specialization", "ibm-data-science"]
    },
    {
      id: "Computer Science",
      label: "Computer Science",
      roles: ["Full-Stack Developer", "Backend Software Engineer", "Cloud Solutions Architect", "AI Engineer"],
      skills: ["JavaScript", "React", "Algorithms", "System Design", "Node.js", "APIs"],
      featuredIds: ["meta-frontend-developer", "generative-ai-llms", "stanford-algorithms"]
    },
    {
      id: "Business",
      label: "Business & Management",
      roles: ["Project Manager", "Product Manager", "Digital Marketing Strategist", "Financial Analyst"],
      skills: ["Agile Leadership", "Roadmapping", "Financial Modeling", "SEO & Analytics", "Stakeholder Management"],
      featuredIds: ["google-project-management", "google-digital-marketing", "wharton-business-foundations"]
    },
    {
      id: "Information Technology",
      label: "Information Technology",
      roles: ["Cybersecurity Analyst", "Cloud Engineer", "IT Support Specialist", "DevSecOps Engineer"],
      skills: ["Network Security", "Linux", "SIEM Tools", "AWS Cloud", "Incident Response"],
      featuredIds: ["google-cybersecurity", "aws-cloud-architect"]
    },
    {
      id: "Design",
      label: "Design & Creative",
      roles: ["UX Designer", "Product Designer", "UI Researcher", "Design Systems Lead"],
      skills: ["Figma", "Wireframing", "Usability Testing", "Prototyping", "Accessibility"],
      featuredIds: ["google-ux-design", "meta-frontend-developer"]
    },
    {
      id: "Personal Development",
      label: "Personal Development",
      roles: ["Executive Communicator", "Team Lead", "Lifelong Learner"],
      skills: ["Critical Thinking", "Negotiation", "Positive Psychology", "Learning Techniques"],
      featuredIds: ["yale-well-being", "wharton-business-foundations"]
    }
  ];

  const CAREER_ROLES = [
    {
      id: "data-analyst",
      label: "Data Analyst",
      headline: "Collect, clean, and visualize data to guide high-impact business decisions.",
      salary: "$82,500",
      openings: "240,000+",
      courseIds: ["google-data-analytics", "ibm-data-science", "ml-specialization"]
    },
    {
      id: "ux-designer",
      label: "UX Designer",
      headline: "Design intuitive digital products through user research, wireframes, and interactive prototypes.",
      salary: "$96,400",
      openings: "115,000+",
      courseIds: ["google-ux-design", "meta-frontend-developer", "google-digital-marketing"]
    },
    {
      id: "project-manager",
      label: "Project Manager",
      headline: "Lead cross-functional teams from kickoff to delivery using Agile, Scrum, and risk planning.",
      salary: "$98,200",
      openings: "310,000+",
      courseIds: ["google-project-management", "wharton-business-foundations", "google-data-analytics"]
    },
    {
      id: "cybersecurity-analyst",
      label: "Cybersecurity Analyst",
      headline: "Protect networks, detect threats with SIEM tools, and secure modern cloud infrastructure.",
      salary: "$106,000",
      openings: "195,000+",
      courseIds: ["google-cybersecurity", "aws-cloud-architect", "stanford-algorithms"]
    },
    {
      id: "software-engineer",
      label: "Full-Stack Developer",
      headline: "Build responsive, accessible web applications and scalable backend APIs from scratch.",
      salary: "$114,500",
      openings: "350,000+",
      courseIds: ["meta-frontend-developer", "stanford-algorithms", "generative-ai-llms"]
    },
    {
      id: "digital-marketer",
      label: "Digital Marketer",
      headline: "Grow brands online with search optimization, paid media strategy, and attribution analytics.",
      salary: "$76,800",
      openings: "160,000+",
      courseIds: ["google-digital-marketing", "google-data-analytics", "wharton-business-foundations"]
    }
  ];

  const COURSES = [
    {
      id: "google-data-analytics",
      title: "Google Data Analytics",
      subtitle: "Prepare for a new career in the high-growth field of data analytics, no experience or degree required.",
      provider: "Google",
      providerAbbr: "G",
      providerColor: "#4285F4",
      instructor: "Google Career Certificates Team",
      instructorTitle: "Senior Data & Curriculum Engineers at Google",
      domain: "Data Science",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "6 months at 10 hours a week",
      rating: 4.8,
      reviewsCount: 142800,
      enrolledCount: "2,410,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-data.jpg",
      skills: ["SQL", "Spreadsheets", "Tableau", "R Programming", "Data Cleaning", "Data Visualization"],
      outcomes: [
        "Gain an immersive understanding of the practices and processes used by a junior or associate data analyst",
        "Learn key analytical skills (data cleaning, analysis, & visualization) and tools (spreadsheets, SQL, R, Tableau)",
        "Understand how to clean and organize data for analysis, and complete calculations using spreadsheets and SQL",
        "Complete a real-world portfolio case study to showcase directly to hiring managers"
      ],
      modules: [
        {
          id: "m1",
          title: "Module 1: Foundations — Data, Data, Everywhere",
          hours: "14 hours",
          description: "Explore how data analysts transform raw observations into strategic business decisions.",
          lessons: [
            {
              id: "gda-1",
              type: "video",
              title: "Welcome to the Data Analytics Ecosystem",
              duration: "8 min",
              slides: [
                { time: 0, heading: "The Six Phases of Data Analysis", bullets: ["Ask: Define the business problem clearly", "Prepare: Collect and store relevant datasets", "Process: Clean anomalies and validate types"] },
                { time: 35, heading: "Analytical Thinking in Practice", bullets: ["Visualization & Pattern Recognition", "Problem-Oriented Thinking", "Correlation vs. Causation"] },
                { time: 70, heading: "Your Modern Toolkit", bullets: ["Spreadsheets for quick modeling", "SQL for relational querying", "Tableau & R for storytelling"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Welcome! Every organization today relies on structured evidence to guide product, financial, and operational decisions." },
                { time: "0:22", sec: 22, text: "Across this certificate, you will master the six-phase analytical lifecycle: Ask, Prepare, Process, Analyze, Share, and Act." },
                { time: "0:48", sec: 48, text: "Notice that strong analysts don't start with charts — they start by framing unambiguous stakeholder questions." },
                { time: "1:15", sec: 75, text: "By the end of this program, you will have hands-on SQL queries, interactive dashboards, and a complete capstone portfolio." }
              ]
            },
            {
              id: "gda-2",
              type: "reading",
              title: "Data Lifecycle & Stakeholder Alignment Guide",
              duration: "10 min",
              content: [
                "Effective data analytics begins before you write a single SQL query. Understanding who needs the answer, what decision the insight unlocks, and how the data was originally captured prevents costly misinterpretation.",
                "Always verify data provenance: check timestamps, timezone standardization, null-handling conventions, and sampling bias before drawing conclusions."
              ],
              codeSnippet: "-- Example: Checking data completeness before analysis\nSELECT\n  COUNT(*) AS total_rows,\n  COUNT(customer_id) AS non_null_customers,\n  MIN(order_date) AS earliest_record,\n  MAX(order_date) AS latest_record\nFROM analytics.orders;",
              takeaways: [
                "Define measurable success metrics with stakeholders upfront.",
                "Audit row counts and null rates before aggregating.",
                "Document assumptions alongside every shared report."
              ]
            },
            {
              id: "gda-3",
              type: "quiz",
              title: "Graded Check: Data Foundations",
              duration: "15 min",
              questions: [
                {
                  q: "Which phase of the data analysis process focuses on removing duplicates, fixing typos, and handling missing values?",
                  options: ["Ask", "Process", "Share", "Act"],
                  answer: 1,
                  explanation: "The Process phase focuses on data integrity — cleaning, transforming, and validating datasets before analysis."
                },
                {
                  q: "Why is SQL essential for working with enterprise datasets?",
                  options: [
                    "It replaces the need for business requirements",
                    "It efficiently queries, filters, and aggregates large relational databases",
                    "It automatically generates slide decks",
                    "It only works with unstructured image files"
                  ],
                  answer: 1,
                  explanation: "SQL is the industry-standard language for extracting, joining, and summarizing structured data stored in relational databases."
                }
              ]
            }
          ]
        },
        {
          id: "m2",
          title: "Module 2: Querying Databases with SQL & Spreadsheets",
          hours: "18 hours",
          description: "Write clean joins, aggregations, and window calculations to answer business questions.",
          lessons: [
            {
              id: "gda-4",
              type: "video",
              title: "Writing Clean SQL Joins & Aggregations",
              duration: "11 min",
              slides: [
                { time: 0, heading: "Relational Table Joins", bullets: ["INNER JOIN for matching records", "LEFT JOIN to preserve primary entities", "Always verify join key uniqueness"] },
                { time: 50, heading: "Grouping & Filtering Metrics", bullets: ["WHERE filters rows before grouping", "HAVING filters aggregated groups", "Order results clearly with ORDER BY"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Real-world analytics rarely lives in a single spreadsheet tab. Data is normalized across customers, orders, and products." },
                { time: "0:40", sec: 40, text: "Using LEFT JOIN ensures you don't accidentally drop customers who haven't placed an order yet when calculating conversion rates." }
              ]
            },
            {
              id: "gda-5",
              type: "quiz",
              title: "Module 2 Assessment: SQL Logic",
              duration: "12 min",
              questions: [
                {
                  q: "Which clause filters aggregated groups AFTER GROUP BY has executed?",
                  options: ["WHERE", "HAVING", "JOIN", "DISTINCT"],
                  answer: 1,
                  explanation: "WHERE filters individual rows prior to grouping, whereas HAVING filters groups created by GROUP BY."
                }
              ]
            }
          ]
        },
        {
          id: "m3",
          title: "Module 3: Storytelling & Dashboards in Tableau",
          hours: "16 hours",
          description: "Design executive-ready dashboards that communicate trends clearly without visual clutter.",
          lessons: [
            {
              id: "gda-6",
              type: "reading",
              title: "Visual Hierarchy & Accessible Chart Selection",
              duration: "12 min",
              content: [
                "Great visualizations reduce cognitive load. Use bar charts for categorical comparisons, line charts for continuous time series, and reserve color strictly for highlighting meaningful signals.",
                "Always pair visual encodings with direct labels, clear units, and colorblind-safe palettes."
              ],
              takeaways: [
                "Avoid 3D pie charts and dual-axis clutter.",
                "Use titles that state the key insight, not just the metric name."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ml-specialization",
      title: "Machine Learning Specialization",
      subtitle: "Break into AI with a foundational program created in collaboration between DeepLearning.AI and Stanford Online.",
      provider: "DeepLearning.AI",
      providerAbbr: "DL",
      providerColor: "#EF4444",
      instructor: "Andrew Ng",
      instructorTitle: "Founder of DeepLearning.AI & Adjunct Professor at Stanford University",
      domain: "Data Science",
      type: "Specialization",
      level: "Beginner",
      durationBucket: "1-3 Months",
      durationText: "3 months at 9 hours a week",
      rating: 4.9,
      reviewsCount: 54600,
      enrolledCount: "985,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-ai.jpg",
      skills: ["Supervised Learning", "Neural Networks", "Python", "TensorFlow", "Decision Trees", "Recommender Systems"],
      outcomes: [
        "Build ML models in Python using popular libraries NumPy and scikit-learn",
        "Build and train supervised machine learning models for prediction and binary classification tasks",
        "Build and train a neural network with TensorFlow to perform multi-class classification",
        "Apply best practices for ML development including bias/variance diagnosis and tree ensembles"
      ],
      modules: [
        {
          id: "ml-m1",
          title: "Module 1: Supervised Machine Learning & Linear Regression",
          hours: "11 hours",
          description: "Understand cost functions, gradient descent, and predictive modeling.",
          lessons: [
            {
              id: "ml-1",
              type: "video",
              title: "What is Machine Learning? Intuition & Linear Models",
              duration: "9 min",
              slides: [
                { time: 0, heading: "Supervised vs. Unsupervised Learning", bullets: ["Supervised: Learn X → y mappings from labeled examples", "Unsupervised: Discover clusters and hidden structure", "Reinforcement: Optimize actions via reward feedback"] },
                { time: 45, heading: "Gradient Descent Optimization", bullets: ["Measure prediction error with Squared Error Cost J(w,b)", "Take iterative steps opposite the gradient", "Tune learning rate alpha for smooth convergence"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Welcome to the Machine Learning Specialization! Machine learning is the science of getting computers to learn without being explicitly programmed." },
                { time: "0:35", sec: 35, text: "In supervised learning, we provide input features X alongside known correct labels y, allowing the algorithm to generalize to new unseen inputs." },
                { time: "1:05", sec: 65, text: "Gradient descent systematically updates parameters w and b to minimize the cost function until it reaches a minimum." }
              ]
            },
            {
              id: "ml-2",
              type: "reading",
              title: "Vectorization & Feature Scaling in NumPy",
              duration: "8 min",
              content: [
                "Vectorized dot products allow modern CPUs and GPUs to compute predictions across thousands of training examples in parallel instead of slow Python for-loops.",
                "Feature scaling (such as Z-score standardization) ensures gradient descent takes direct paths toward the minimum rather than oscillating across elongated contours."
              ],
              codeSnippet: "import numpy as np\n\ndef predict(X, w, b):\n    # Vectorized dot product across m examples\n    return np.dot(X, w) + b",
              takeaways: [
                "Prefer NumPy vectorized operations over explicit loops.",
                "Normalize features when scales differ by orders of magnitude."
              ]
            },
            {
              id: "ml-3",
              type: "quiz",
              title: "Practice Quiz: Gradient Descent & Cost",
              duration: "10 min",
              questions: [
                {
                  q: "What happens if the learning rate alpha in gradient descent is set far too large?",
                  options: [
                    "Convergence becomes guaranteed in one step",
                    "Gradient descent may overshoot the minimum and diverge",
                    "The dataset size automatically shrinks",
                    "All weights remain frozen at zero"
                  ],
                  answer: 1,
                  explanation: "When alpha is too large, parameter updates overshoot the valley of the cost function, causing cost to oscillate upward and diverge."
                }
              ]
            }
          ]
        },
        {
          id: "ml-m2",
          title: "Module 2: Neural Networks & Deep Learning Foundations",
          hours: "14 hours",
          description: "Implement forward propagation, activation functions, and TensorFlow training loops.",
          lessons: [
            {
              id: "ml-4",
              type: "video",
              title: "Inside a Neural Network Layer",
              duration: "10 min",
              slides: [
                { time: 0, heading: "From Logistic Units to Deep Layers", bullets: ["Each neuron computes a weighted sum plus activation", "ReLU enables non-linear representations", "Softmax outputs multi-class probabilities"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Neural networks stack layers of simple computational units so early layers detect edges or basic patterns while deeper layers compose rich concepts." }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "generative-ai-llms",
      title: "Generative AI with Large Language Models",
      subtitle: "Learn the fundamentals of how LLMs work, fine-tuning with LoRA, RLHF alignment, and production RAG workflows.",
      provider: "DeepLearning.AI",
      providerAbbr: "DL",
      providerColor: "#EF4444",
      instructor: "Antje Barth & Chris Fregly",
      instructorTitle: "Principal AI Developer Advocates",
      domain: "Computer Science",
      type: "Course",
      level: "Intermediate",
      durationBucket: "1-4 Weeks",
      durationText: "3 weeks at 6 hours a week",
      rating: 4.8,
      reviewsCount: 19450,
      enrolledCount: "380,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: true,
      language: "English",
      image: "assets/images/course-ai.jpg",
      skills: ["LLMs", "Transformer Architecture", "Prompt Engineering", "Fine-Tuning", "RLHF", "RAG"],
      outcomes: [
        "Explain the Transformer self-attention mechanism and scaling laws",
        "Fine-tune foundation models efficiently using LoRA and parameter-efficient methods",
        "Ground LLM responses using Retrieval-Augmented Generation (RAG) and tool use",
        "Evaluate generative AI systems responsibly for accuracy and safety"
      ],
      modules: [
        {
          id: "genai-1",
          title: "Module 1: Transformer Architecture & Pre-training",
          hours: "5 hours",
          description: "Understand tokenization, positional encoding, and multi-head self-attention.",
          lessons: [
            {
              id: "gai-1",
              type: "video",
              title: "How Self-Attention Captures Context",
              duration: "12 min",
              slides: [
                { time: 0, heading: "Attention Is All You Need", bullets: ["Queries, Keys, and Values compute contextual weights", "Parallel token processing outperforms sequential RNNs", "Context window governs long-range reasoning"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Self-attention lets every token attend directly to every other token in the prompt, disambiguating meaning dynamically from surrounding context." }
              ]
            },
            {
              id: "gai-2",
              type: "quiz",
              title: "Check: PEFT & RAG Concepts",
              duration: "8 min",
              questions: [
                {
                  q: "Why is LoRA (Low-Rank Adaptation) widely used for fine-tuning LLMs?",
                  options: [
                    "It deletes half of the model layers",
                    "It freezes base weights and trains tiny low-rank adapter matrices, cutting memory dramatically",
                    "It disables tokenization",
                    "It requires retraining from scratch on trillions of tokens"
                  ],
                  answer: 1,
                  explanation: "LoRA freezes pre-trained weights and injects small trainable rank-decomposition matrices, saving GPU memory and storage."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "google-ux-design",
      title: "Google UX Design",
      subtitle: "Design accessible user experiences from empathy maps and wireframes to interactive Figma prototypes.",
      provider: "Google",
      providerAbbr: "G",
      providerColor: "#4285F4",
      instructor: "Google UX Design Team",
      instructorTitle: "Staff Interaction Designers & UX Researchers",
      domain: "Design",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "6 months at 10 hours a week",
      rating: 4.8,
      reviewsCount: 84200,
      enrolledCount: "1,320,000",
      isPlus: true,
      isAiEnhanced: false,
      isFree: false,
      language: "English",
      image: "assets/images/course-ux.jpg",
      skills: ["Figma", "UX Research", "Wireframing", "Prototyping", "Usability Testing", "Design Systems"],
      outcomes: [
        "Follow the user-centered design process: empathize, define, ideate, prototype, and test",
        "Create responsive websites and mobile apps inside Figma with reusable component libraries",
        "Conduct moderated usability studies and synthesize findings into actionable design updates",
        "Graduate with 3 end-to-end UX portfolio case studies"
      ],
      modules: [
        {
          id: "ux-1",
          title: "Module 1: Foundations of User Experience Design",
          hours: "16 hours",
          description: "Learn what makes digital products usable, equitable, enjoyable, and useful.",
          lessons: [
            {
              id: "ux-l1",
              type: "video",
              title: "Designing for Equity and Accessibility",
              duration: "9 min",
              slides: [
                { time: 0, heading: "Four Pillars of Great UX", bullets: ["Usable: Clear hierarchy & effortless navigation", "Equitable: Works across diverse abilities & contexts", "Enjoyable: Thoughtful micro-interactions", "Useful: Solves a real human problem"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Great UX isn't just about visual polish — it begins by understanding real user constraints, accessibility needs, and everyday environments." }
              ]
            },
            {
              id: "ux-l2",
              type: "quiz",
              title: "UX Research & Accessibility Quiz",
              duration: "10 min",
              questions: [
                {
                  q: "What is the primary goal of a low-fidelity wireframe?",
                  options: [
                    "Finalizing brand photography and shadows",
                    "Quickly exploring layout structure and user flows before visual styling",
                    "Writing production CSS animations",
                    "Deploying database migrations"
                  ],
                  answer: 1,
                  explanation: "Low-fidelity wireframes let designers test information architecture and flows rapidly without getting distracted by colors or typography."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "meta-frontend-developer",
      title: "Meta Front-End Developer",
      subtitle: "Launch your career as a front-end developer. Master semantic HTML, modern CSS, JavaScript, and React.",
      provider: "Meta",
      providerAbbr: "M",
      providerColor: "#0064E0",
      instructor: "Meta Engineering Staff",
      instructorTitle: "Front-End Engineers at Meta",
      domain: "Computer Science",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "7 months at 6 hours a week",
      rating: 4.7,
      reviewsCount: 31900,
      enrolledCount: "640,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-dev.jpg",
      skills: ["HTML5", "CSS Grid & Flexbox", "JavaScript ES6+", "React", "Version Control", "Web Accessibility"],
      outcomes: [
        "Create responsive websites using semantic HTML5, CSS Grid, Flexbox, and accessible landmarks",
        "Write clean, modular JavaScript to manage state, DOM updates, and asynchronous APIs",
        "Build interactive component architectures and test UI flows thoroughly",
        "Complete a full capstone web application portfolio piece"
      ],
      modules: [
        {
          id: "meta-1",
          title: "Module 1: Semantic HTML, CSS Layout & Responsive Design",
          hours: "15 hours",
          description: "Architect accessible layouts with CSS custom properties, Flexbox, and Grid.",
          lessons: [
            {
              id: "mfe-1",
              type: "video",
              title: "Mastering CSS Grid and Responsive Breakpoints",
              duration: "10 min",
              slides: [
                { time: 0, heading: "Flexbox vs. CSS Grid", bullets: ["Flexbox excels at 1D alignment along a row or column", "Grid defines explicit 2D tracks & fluid auto-fit columns", "Combine semantic landmarks with logical spacing"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Modern CSS removes fragile float hacks. By combining CSS Grid for macro page regions and Flexbox for component internals, layouts adapt cleanly from desktop to mobile." }
              ]
            },
            {
              id: "mfe-2",
              type: "quiz",
              title: "Front-End Fundamentals Check",
              duration: "10 min",
              questions: [
                {
                  q: "Which HTML element should wrap the primary unique content of a document for accessibility?",
                  options: ["<div>", "<main>", "<span>", "<section>"],
                  answer: 1,
                  explanation: "The <main> landmark lets screen readers and assistive technologies jump directly to the page's core content."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "google-cybersecurity",
      title: "Google Cybersecurity",
      subtitle: "Protect systems and networks against modern cyber threats using Linux, Python, SQL, and SIEM tools.",
      provider: "Google",
      providerAbbr: "G",
      providerColor: "#4285F4",
      instructor: "Google Security Operations Team",
      instructorTitle: "Security Analysts & Incident Responders",
      domain: "Information Technology",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "6 months at 7 hours a week",
      rating: 4.8,
      reviewsCount: 41200,
      enrolledCount: "890,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-cyber.jpg",
      skills: ["Network Security", "Linux", "SIEM", "Python Automation", "Risk Assessment", "Incident Response"],
      outcomes: [
        "Understand security frameworks (NIST CSF, CIA Triad) and risk management controls",
        "Analyze network traffic and investigate alerts using SIEM platforms",
        "Use Linux command-line tools and SQL queries to inspect logs and permissions",
        "Write basic Python scripts to automate routine security triage tasks"
      ],
      modules: [
        {
          id: "cyb-1",
          title: "Module 1: Foundations of Cybersecurity & the CIA Triad",
          hours: "12 hours",
          description: "Explore Confidentiality, Integrity, and Availability across enterprise architectures.",
          lessons: [
            {
              id: "cyb-l1",
              type: "video",
              title: "Understanding Threat Actors & Defense in Depth",
              duration: "11 min",
              slides: [
                { time: 0, heading: "The CIA Triad", bullets: ["Confidentiality: Authorized access only", "Integrity: Data remains accurate and untampered", "Availability: Reliable access when needed"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Defense in depth layers physical, technical, and administrative controls so a single failed safeguard never compromises the whole organization." }
              ]
            },
            {
              id: "cyb-l2",
              type: "quiz",
              title: "Security Principles Quiz",
              duration: "10 min",
              questions: [
                {
                  q: "Which pillar of the CIA triad ensures data has not been altered in transit or storage?",
                  options: ["Confidentiality", "Integrity", "Availability", "Non-repudiation"],
                  answer: 1,
                  explanation: "Integrity guarantees data remains authentic, accurate, and protected from unauthorized modification."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "google-project-management",
      title: "Google Project Management",
      subtitle: "Lead complex projects successfully with practical Agile, Scrum, budgeting, and risk frameworks.",
      provider: "Google",
      providerAbbr: "G",
      providerColor: "#4285F4",
      instructor: "Google Program Management Office",
      instructorTitle: "Senior Technical Program Managers",
      domain: "Business",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "6 months at 10 hours a week",
      rating: 4.8,
      reviewsCount: 112400,
      enrolledCount: "1,750,000",
      isPlus: true,
      isAiEnhanced: false,
      isFree: false,
      language: "English",
      image: "assets/images/course-business.jpg",
      skills: ["Agile & Scrum", "Project Charters", "Risk Management", "Stakeholder Alignment", "Budgeting", "Retrospectives"],
      outcomes: [
        "Create project charters, work breakdown structures, and realistic milestone schedules",
        "Manage project scope, budgets, and cross-functional risk registers proactively",
        "Facilitate Scrum ceremonies including sprint planning, standups, and retrospectives"
      ],
      modules: [
        {
          id: "pm-1",
          title: "Module 1: Initiating Projects & Defining Scope",
          hours: "14 hours",
          description: "Align stakeholders around clear goals, deliverables, and measurable criteria.",
          lessons: [
            {
              id: "pm-l1",
              type: "video",
              title: "Writing Clear Project Charters & SMART Goals",
              duration: "9 min",
              slides: [
                { time: 0, heading: "Preventing Scope Creep", bullets: ["Define explicit in-scope and out-of-scope items", "Identify key sponsors and decision owners via RACI", "Anchor timelines to critical path dependencies"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Most projects fail in initiation, not execution — when teams hold conflicting assumptions about what 'done' looks like." }
              ]
            },
            {
              id: "pm-l2",
              type: "quiz",
              title: "Project Initiation & Agile Check",
              duration: "10 min",
              questions: [
                {
                  q: "What is the primary purpose of a RACI matrix in project initiation?",
                  options: [
                    "Calculating monthly payroll deductions",
                    "Clarifying who is Responsible, Accountable, Consulted, and Informed for deliverables",
                    "Replacing daily standups completely",
                    "Encrypting production databases"
                  ],
                  answer: 1,
                  explanation: "A RACI matrix prevents ambiguity by explicitly assigning decision ownership and communication roles."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "ibm-data-science",
      title: "IBM Data Science",
      subtitle: "Develop hands-on skills in Python, SQL, machine learning, and Jupyter notebooks used by data scientists.",
      provider: "IBM",
      providerAbbr: "IBM",
      providerColor: "#054ADA",
      instructor: "Dr. Joseph Santarcangelo",
      instructorTitle: "Senior Data Scientist at IBM",
      domain: "Data Science",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "5 months at 10 hours a week",
      rating: 4.6,
      reviewsCount: 73400,
      enrolledCount: "1,120,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-data.jpg",
      skills: ["Python", "Pandas", "Scikit-learn", "SQL", "Jupyter", "Applied Machine Learning"],
      outcomes: [
        "Master Python data manipulation using Pandas and NumPy",
        "Build predictive classification and regression models with Scikit-learn",
        "Present an applied SpaceX landing prediction capstone project"
      ],
      modules: [
        {
          id: "ibm-1",
          title: "Module 1: Python for Data Science & Exploratory Analysis",
          hours: "15 hours",
          description: "Load, transform, and summarize structured datasets in Python.",
          lessons: [
            {
              id: "ibm-l1",
              type: "video",
              title: "Exploratory Data Analysis with Pandas",
              duration: "10 min",
              slides: [
                { time: 0, heading: "Rapid EDA Workflow", bullets: ["Inspect schema with df.info() and df.describe()", "Handle missing observations systematically", "Group and pivot by business dimensions"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Before training any model, exploratory data analysis uncovers outliers, class imbalance, and subtle feature correlations." }
              ]
            },
            {
              id: "ibm-l2",
              type: "quiz",
              title: "Applied Python & EDA Quiz",
              duration: "10 min",
              questions: [
                {
                  q: "Which Pandas method quickly generates summary statistics (count, mean, std, percentiles) for numeric columns?",
                  options: ["df.describe()", "df.join()", "df.drop()", "df.to_json()"],
                  answer: 0,
                  explanation: "df.describe() outputs descriptive statistics across numeric columns in one concise table."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "stanford-algorithms",
      title: "Algorithms Specialization",
      subtitle: "Master the fundamentals of algorithms, graph theory, divide-and-conquer, and dynamic programming.",
      provider: "Stanford Online",
      providerAbbr: "S",
      providerColor: "#8C1515",
      instructor: "Tim Roughgarden",
      instructorTitle: "Professor of Computer Science",
      domain: "Computer Science",
      type: "Specialization",
      level: "Intermediate",
      durationBucket: "3-6 Months",
      durationText: "4 months at 6 hours a week",
      rating: 4.9,
      reviewsCount: 28900,
      enrolledCount: "520,000",
      isPlus: true,
      isAiEnhanced: false,
      isFree: true,
      language: "English",
      image: "assets/images/course-dev.jpg",
      skills: ["Algorithms", "Data Structures", "Graph Theory", "Dynamic Programming", "Big-O Analysis"],
      outcomes: [
        "Analyze asymptotic time and space complexity rigorously",
        "Implement merge sort, quicksort, Dijkstra's shortest path, and union-find",
        "Solve challenging technical interview and systems optimization problems"
      ],
      modules: [
        {
          id: "alg-1",
          title: "Module 1: Asymptotic Analysis & Divide and Conquer",
          hours: "12 hours",
          description: "Understand Big-O notation and the Master Method for recurrences.",
          lessons: [
            {
              id: "alg-l1",
              type: "video",
              title: "Why Asymptotic Notation Matters at Scale",
              duration: "12 min",
              slides: [
                { time: 0, heading: "Growth Rates in Practice", bullets: ["O(n log n) beats O(n^2) dramatically above 10,000 items", "Master Method evaluates recursive divide-and-conquer costs", "Worst-case vs. randomized expected bounds"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Hardware improves every year, yet algorithmic efficiency remains the multiplier that separates milliseconds from hours at scale." }
              ]
            },
            {
              id: "alg-l2",
              type: "quiz",
              title: "Asymptotic Complexity Quiz",
              duration: "10 min",
              questions: [
                {
                  q: "What is the worst-case time complexity of Merge Sort on an array of n elements?",
                  options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
                  answer: 1,
                  explanation: "Merge Sort recursively splits into log(n) levels and performs O(n) merging work at each level, yielding O(n log n)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "google-digital-marketing",
      title: "Google Digital Marketing & E-commerce",
      subtitle: "Learn search optimization, email marketing, analytics attribution, and e-commerce storefront growth.",
      provider: "Google",
      providerAbbr: "G",
      providerColor: "#4285F4",
      instructor: "Google Marketing Instructors",
      instructorTitle: "Growth & E-Commerce Leads",
      domain: "Business",
      type: "Professional Certificate",
      level: "Beginner",
      durationBucket: "3-6 Months",
      durationText: "6 months at 10 hours a week",
      rating: 4.8,
      reviewsCount: 36700,
      enrolledCount: "715,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: false,
      language: "English",
      image: "assets/images/course-marketing.jpg",
      skills: ["SEO", "Email Marketing", "Google Analytics", "Paid Media", "Customer Loyalty", "E-Commerce"],
      outcomes: [
        "Attract and engage customers through search, social, and lifecycle email campaigns",
        "Measure return on ad spend and customer lifetime value with analytics",
        "Launch and optimize a high-converting e-commerce merchandising funnel"
      ],
      modules: [
        {
          id: "mkt-1",
          title: "Module 1: Building the Marketing Funnel & Brand Strategy",
          hours: "12 hours",
          description: "Map awareness, consideration, conversion, and retention touchpoints.",
          lessons: [
            {
              id: "mkt-l1",
              type: "video",
              title: "Full-Funnel Digital Growth Strategy",
              duration: "8 min",
              slides: [
                { time: 0, heading: "Modern Growth Funnels", bullets: ["Awareness: Reach high-intent audiences organically & via search", "Conversion: Eliminate checkout friction", "Retention: Personalize lifecycle messaging"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Sustainable digital growth balances new acquisition with high retention and clear attribution metrics." }
              ]
            },
            {
              id: "mkt-l2",
              type: "quiz",
              title: "Growth Funnel & Analytics Quiz",
              duration: "10 min",
              questions: [
                {
                  q: "Which metric measures the total revenue a business expects from a customer across their relationship?",
                  options: ["Bounce Rate", "Customer Lifetime Value (LTV)", "Cost Per Click", "Impressions"],
                  answer: 1,
                  explanation: "Customer Lifetime Value (LTV) captures cumulative expected value and helps guide acquisition budgets."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "yale-well-being",
      title: "The Science of Well-Being",
      subtitle: "Yale's most popular course ever — build evidence-based habits for focus, resilience, and lasting happiness.",
      provider: "Yale",
      providerAbbr: "Y",
      providerColor: "#00356B",
      instructor: "Dr. Laurie Santos",
      instructorTitle: "Professor of Psychology at Yale University",
      domain: "Personal Development",
      type: "Course",
      level: "Beginner",
      durationBucket: "1-4 Weeks",
      durationText: "10 weeks at 2 hours a week",
      rating: 4.9,
      reviewsCount: 41200,
      enrolledCount: "4,650,000",
      isPlus: false,
      isAiEnhanced: false,
      isFree: true,
      language: "English",
      image: "assets/images/course-business.jpg",
      skills: ["Behavioral Psychology", "Habit Formation", "Mindfulness", "Cognitive Reframing", "Resilience"],
      outcomes: [
        "Understand cognitive biases that distort our predictions about happiness",
        "Practice science-backed rewirement exercises including gratitude, sleep, and social connection",
        "Design your environment to sustain long-term positive habits"
      ],
      modules: [
        {
          id: "yale-1",
          title: "Module 1: Misconceptions About Happiness",
          hours: "4 hours",
          description: "Discover why intuition often misleads us about grades, income, and comparison.",
          lessons: [
            {
              id: "yale-l1",
              type: "video",
              title: "The GI Joe Fallacy & Knowing vs. Doing",
              duration: "9 min",
              slides: [
                { time: 0, heading: "Why Knowing Isn't Half the Battle", bullets: ["Insight alone rarely shifts behavior", "Intentional daily practice rewires habits", "Social connection outperforms material metrics"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Welcome to The Science of Well-Being. Research consistently shows that building intentional daily practices transforms well-being far more than passive insight." }
              ]
            },
            {
              id: "yale-l2",
              type: "reading",
              title: "Weekly Rewirement Practice Workbook",
              duration: "10 min",
              content: [
                "Research shows that deliberate daily habits — such as 20 minutes of movement, consistent sleep, and writing three specific gratitude reflections — measurably improve mood and focus within weeks.",
                "Pair each habit with an existing cue in your daily schedule to reduce friction."
              ],
              takeaways: [
                "Track one concrete habit per week rather than trying to overhaul everything at once.",
                "Schedule social connection intentionally on your calendar."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "wharton-business-foundations",
      title: "Business Foundations Specialization",
      subtitle: "Develop core business literacy across marketing, accounting, operations, and corporate finance.",
      provider: "University of Michigan",
      providerAbbr: "M",
      providerColor: "#00274C",
      instructor: "Prof. Marcus Thorne & Faculty",
      instructorTitle: "Senior Business & Finance Faculty",
      domain: "Business",
      type: "Specialization",
      level: "Beginner",
      durationBucket: "1-3 Months",
      durationText: "3 months at 5 hours a week",
      rating: 4.7,
      reviewsCount: 22600,
      enrolledCount: "490,000",
      isPlus: true,
      isAiEnhanced: false,
      isFree: false,
      language: "English",
      image: "assets/images/course-business.jpg",
      skills: ["Financial Accounting", "Corporate Finance", "Operations", "Strategic Marketing", "Unit Economics"],
      outcomes: [
        "Read balance sheets, income statements, and cash flow statements confidently",
        "Evaluate project investments using Net Present Value (NPV) and IRR",
        "Connect operational bottlenecks directly to financial performance"
      ],
      modules: [
        {
          id: "biz-1",
          title: "Module 1: Reading Financial Statements & Unit Economics",
          hours: "10 hours",
          description: "Bridge accounting metrics with real executive decision-making.",
          lessons: [
            {
              id: "biz-l1",
              type: "video",
              title: "Income Statement vs. Cash Flow Statement",
              duration: "10 min",
              slides: [
                { time: 0, heading: "Cash Is King", bullets: ["Profitability != Immediate Cash Availability", "Working capital ties up cash in inventory & receivables", "Free cash flow funds strategic reinvestment"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "A company can look profitable on an accrual income statement while running dangerously low on cash — understanding both statements keeps leaders grounded." }
              ]
            },
            {
              id: "biz-l2",
              type: "quiz",
              title: "Financial Literacy Knowledge Check",
              duration: "10 min",
              questions: [
                {
                  q: "Which financial statement shows a company's assets, liabilities, and shareholders' equity at a specific point in time?",
                  options: ["Income Statement", "Balance Sheet", "Cash Flow Statement", "Marketing Budget"],
                  answer: 1,
                  explanation: "The Balance Sheet captures a snapshot of Assets = Liabilities + Equity at a given date."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "aws-cloud-architect",
      title: "Cloud Solutions Architecture",
      subtitle: "Design resilient, secure, cost-optimized cloud architectures for enterprise workloads.",
      provider: "Imperial College",
      providerAbbr: "IC",
      providerColor: "#003E74",
      instructor: "Dr. Elena Vance",
      instructorTitle: "Distinguished Cloud Architect",
      domain: "Information Technology",
      type: "Guided Project",
      level: "Intermediate",
      durationBucket: "Less Than 2 Hours",
      durationText: "2 hours hands-on lab",
      rating: 4.8,
      reviewsCount: 9400,
      enrolledCount: "145,000",
      isPlus: true,
      isAiEnhanced: true,
      isFree: true,
      language: "English",
      image: "assets/images/course-cyber.jpg",
      skills: ["Cloud Architecture", "Load Balancing", "IAM Least Privilege", "VPC Networking", "High Availability"],
      outcomes: [
        "Architect multi-zone high-availability compute and database tiers",
        "Apply least-privilege IAM policies and VPC subnet isolation"
      ],
      modules: [
        {
          id: "cld-1",
          title: "Module 1: Multi-Zone Fault Tolerant Blueprint",
          hours: "2 hours",
          description: "Deploy a production-ready cloud topology step by step.",
          lessons: [
            {
              id: "cld-l1",
              type: "video",
              title: "Designing Zero-Downtime Cloud Architectures",
              duration: "8 min",
              slides: [
                { time: 0, heading: "Well-Architected Pillars", bullets: ["Security & Zero-Trust Boundaries", "Reliability across Availability Zones", "Cost Optimization via Right-Sizing"] }
              ],
              transcript: [
                { time: "0:00", sec: 0, text: "Building for failure means assuming any single instance or zone can go offline, while your load balancers keep users completely uninterrupted." }
              ]
            },
            {
              id: "cld-l2",
              type: "quiz",
              title: "Cloud High-Availability Lab Check",
              duration: "10 min",
              questions: [
                {
                  q: "Why should production web tiers span multiple Availability Zones (AZs)?",
                  options: [
                    "To remove the need for HTTPS encryption",
                    "To ensure the application stays online even if an entire data center facility loses power or connectivity",
                    "To double database latency intentionally",
                    "To disable auto-scaling"
                  ],
                  answer: 1,
                  explanation: "Deploying across independent Availability Zones protects uptime against single-facility outages."
                }
              ]
            }
          ]
        }
      ]
    }
  ];

  const DEGREES = [
    {
      id: "mcs-illinois",
      university: "University of Michigan Online",
      title: "Master of Computer Science in Data & AI",
      level: "Master's Degree",
      duration: "12–36 months",
      tuition: "$21,440 total",
      deadline: "Applications open for Fall 2026",
      image: "assets/images/course-ai.jpg"
    },
    {
      id: "mba-imperial",
      university: "Imperial College London",
      title: "Global Master of Business Administration (MBA)",
      level: "Master's Degree",
      duration: "24 months",
      tuition: "$48,500 total",
      deadline: "Next cohort starts September",
      image: "assets/images/course-business.jpg"
    },
    {
      id: "bs-cs",
      university: "University of London",
      title: "Bachelor of Science in Computer Science",
      level: "Bachelor's Degree",
      duration: "36–72 months",
      tuition: "$16,200 total",
      deadline: "Flexible performance-based admission",
      image: "assets/images/course-dev.jpg"
    },
    {
      id: "ms-cyber",
      university: "Stanford Online Engineering",
      title: "Graduate Certificate in Cybersecurity & Cloud Systems",
      level: "Graduate Certificate",
      duration: "9–15 months",
      tuition: "$11,900 total",
      deadline: "Credit-eligible toward MS degree",
      image: "assets/images/course-cyber.jpg"
    }
  ];

  const TESTIMONIALS = [
    {
      name: "Priya Nair",
      role: "Senior Data Analyst at FinScale",
      credential: "Google Data Analytics Certificate",
      quote: "Completing the SQL and Tableau capstone gave me real portfolio projects to walk through in interviews. I transitioned from operations into analytics in four months.",
      avatar: "assets/images/learner-portraits.jpg"
    },
    {
      name: "Marcus Chen",
      role: "Machine Learning Engineer",
      credential: "Machine Learning Specialization",
      quote: "The clear intuition behind gradient descent, vectorization, and neural nets made complex AI papers click immediately. I use these workflows every single day.",
      avatar: "M"
    },
    {
      name: "Sofia Alvarez",
      role: "Product Designer at Northstar",
      credential: "Google UX Design Certificate",
      quote: "Having structured peer critiques and real usability testing frameworks pushed my Figma case studies to a professional standard recruiters noticed right away.",
      avatar: "S"
    }
  ];

  const SAMPLE_REVIEWS = [
    {
      author: "Daniel K.",
      rating: 5,
      date: "2 weeks ago",
      comment: "Best structured curriculum I have taken online. The combination of short focused videos, real SQL labs, and graded checkpoints keeps momentum high."
    },
    {
      author: "Amina R.",
      rating: 5,
      date: "1 month ago",
      comment: "Clear explanations without fluff. Being able to download transcripts and take timestamped notes made studying alongside a full-time job completely manageable."
    },
    {
      author: "Lucas W.",
      rating: 4,
      date: "2 months ago",
      comment: "Strong foundational coverage and practical portfolio takeaways. Would love even more advanced bonus challenges at the end!"
    }
  ];

  return {
    PARTNERS,
    EXPLORE_DOMAINS,
    CAREER_ROLES,
    COURSES,
    DEGREES,
    TESTIMONIALS,
    SAMPLE_REVIEWS
  };
})();
