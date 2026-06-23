// Mock database representing coding ninjas data

export const COURSES = [
  {
    id: "fsd-mern",
    title: "Full Stack Web Development with MERN",
    category: "Full Stack Development",
    rating: 4.8,
    reviewsCount: 1540,
    duration: "6 Months",
    lessons: 120,
    enrolledStudents: 12840,
    price: 34999,
    originalPrice: 49999,
    level: "Beginner",
    certification: "Yes",
    instructor: {
      name: "Ankush Singla",
      role: "Co-Founder & Instructor, ex-Facebook",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
    },
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop",
    description: "Learn HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. Build production-ready web apps and get ready for product-based companies.",
    features: ["1:1 Mentor Support", "15+ Projects", "Placement Assistance", "Lifetime Access"],
    curriculum: [
      {
        moduleName: "Module 1: Front-end Basics (HTML, CSS, JS)",
        duration: "4 Weeks",
        lessons: [
          "Introduction to HTML5 & Semantic Web",
          "Advanced CSS3 layouts (Flexbox, Grid, Responsive Design)",
          "JavaScript Programming Essentials",
          "DOM Manipulation, Events, & Async Programming"
        ]
      },
      {
        moduleName: "Module 2: React.js & Frontend Frameworks",
        duration: "6 Weeks",
        lessons: [
          "React Architecture & Component Lifecycle",
          "State Management (Hooks, Context API)",
          "Routing with React Router DOM",
          "Styling React with Tailwind CSS & Motion Animations"
        ]
      },
      {
        moduleName: "Module 3: Backend & Database (Node, Express, MongoDB)",
        duration: "8 Weeks",
        lessons: [
          "Node.js Runtime Environment & Core Modules",
          "Building RESTful APIs with Express",
          "NoSQL Databases & Mongoose Schemas",
          "JSON Web Token (JWT) Authentication & Security"
        ]
      },
      {
        moduleName: "Module 4: Advanced Systems & Projects",
        duration: "6 Weeks",
        lessons: [
          "Redux Toolkit Global State Management",
          "Websockets & Real-time Communication (Socket.io)",
          "CI/CD Pipeline & Vercel/AWS Deployment",
          "Capstone Project: Full E-Commerce Stack"
        ]
      }
    ]
  },
  {
    id: "data-analytics",
    title: "Data Analytics Bootcamp",
    category: "Data Analytics",
    rating: 4.7,
    reviewsCount: 980,
    duration: "4 Months",
    lessons: 90,
    enrolledStudents: 8430,
    price: 24999,
    originalPrice: 34999,
    level: "Beginner",
    certification: "Yes",
    instructor: {
      name: "Nidhi Agarwal",
      role: "Sr. Data Scientist, ex-Amazon",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop"
    },
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    description: "Master Excel, SQL, Tableau, Power BI, and Python for Data Analysis. Turn complex datasets into actionable business insights.",
    features: ["Live Doubt Resolution", "10+ Case Studies", "Industry Mentors", "Resume Feedback"],
    curriculum: [
      {
        moduleName: "Module 1: Excel for Business Intelligence",
        duration: "3 Weeks",
        lessons: [
          "Data cleaning and formatting",
          "Advanced Formulas (VLOOKUP, INDEX-MATCH, XLOOKUP)",
          "Pivot Tables and Interactive Charts",
          "Macros & Introduction to VBA"
        ]
      },
      {
        moduleName: "Module 2: Relational Databases & SQL",
        duration: "4 Weeks",
        lessons: [
          "SQL Querying fundamentals (SELECT, WHERE, ORDER BY)",
          "Aggregations and Joins (INNER, LEFT, RIGHT, FULL)",
          "Subqueries, CTEs, and Window Functions",
          "Database Design and Optimization"
        ]
      },
      {
        moduleName: "Module 3: Data Visualization (Tableau & Power BI)",
        duration: "5 Weeks",
        lessons: [
          "Storytelling with Data principles",
          "Creating dashboards in Tableau",
          "Data Modeling in Power BI using DAX",
          "Publishing and sharing dashboards"
        ]
      },
      {
        moduleName: "Module 4: Python for Analytics",
        duration: "4 Weeks",
        lessons: [
          "Python syntax and core concepts",
          "Data manipulation using Pandas",
          "Numerical analysis with NumPy",
          "Visualization using Matplotlib & Seaborn"
        ]
      }
    ]
  },
  {
    id: "data-science",
    title: "Data Science & Machine Learning Masterclass",
    category: "Data Science",
    rating: 4.9,
    reviewsCount: 2120,
    duration: "8 Months",
    lessons: 180,
    enrolledStudents: 15300,
    price: 39999,
    originalPrice: 59999,
    level: "Intermediate",
    certification: "Yes",
    instructor: {
      name: "Siddharth Bhasin",
      role: "Director of AI, ex-Microsoft",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&auto=format&fit=crop"
    },
    thumbnail: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?q=80&w=600&auto=format&fit=crop",
    description: "Deep dive into statistical analysis, predictive modeling, machine learning algorithms, deep learning, and NLP using Python and TensorFlow.",
    features: ["1:1 Career Coaching", "Kaggle Competitions", "GPU Server Access", "Interview Prep"],
    curriculum: [
      {
        moduleName: "Module 1: Mathematical Foundations",
        duration: "4 Weeks",
        lessons: [
          "Linear Algebra for Machine Learning",
          "Calculus & Gradient Descent",
          "Probability & Mathematical Statistics",
          "Hypothesis Testing and A/B Testing"
        ]
      },
      {
        moduleName: "Module 2: Advanced Python & Machine Learning",
        duration: "10 Weeks",
        lessons: [
          "Scikit-Learn pipeline creation",
          "Supervised Learning: Regressions, Decision Trees, SVM",
          "Unsupervised Learning: K-Means, PCA, Hierarchical",
          "Ensemble methods: Random Forest, XGBoost, LightGBM"
        ]
      },
      {
        moduleName: "Module 3: Neural Networks & Deep Learning",
        duration: "10 Weeks",
        lessons: [
          "Perceptrons & Multi-Layer Neural Networks",
          "Backpropagation & Activation Functions",
          "TensorFlow & Keras API",
          "Convolutional Neural Networks (CNN) for Computer Vision"
        ]
      },
      {
        moduleName: "Module 4: Natural Language Processing & Deployment",
        duration: "8 Weeks",
        lessons: [
          "Text Preprocessing & Tokenization",
          "Word Embeddings (Word2Vec, GloVe)",
          "Recurrent Neural Networks (RNN) & LSTMs",
          "Model Deployment with Flask and Docker on AWS"
        ]
      }
    ]
  },
  {
    id: "gen-ai",
    title: "Generative AI & LLM Engineering",
    category: "Generative AI",
    rating: 4.8,
    reviewsCount: 650,
    duration: "3 Months",
    lessons: 75,
    enrolledStudents: 5200,
    price: 29999,
    originalPrice: 44999,
    level: "Advanced",
    certification: "Yes",
    instructor: {
      name: "Dr. Aditya Sen",
      role: "GenAI Researcher, ex-Google Brain",
      avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=256&auto=format&fit=crop"
    },
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=600&auto=format&fit=crop",
    description: "Learn to build intelligent apps using OpenAI, LangChain, LlamaIndex, Vector Databases, and Fine-tune LLMs. Master RAG systems.",
    features: ["API Credits Worth $100", "LangChain Certification", "Advanced RAG Projects", "AI Hackathons"],
    curriculum: [
      {
        moduleName: "Module 1: Transformer Architectures & LLM Basics",
        duration: "2 Weeks",
        lessons: [
          "The Transformer Attention Mechanism",
          "BERT vs. GPT models",
          "Tokenizers and Embedding vectors",
          "Prompt Engineering techniques"
        ]
      },
      {
        moduleName: "Module 2: Building AI Apps with LangChain & LlamaIndex",
        duration: "4 Weeks",
        lessons: [
          "Chains, Agents, and Tools in LangChain",
          "Vector Databases (Pinecone, Chroma, Milvus)",
          "Semantic search and Retrievers",
          "Building Chatbots with memory"
        ]
      },
      {
        moduleName: "Module 3: Retrieval-Augmented Generation (RAG) Systems",
        duration: "3 Weeks",
        lessons: [
          "Basic RAG architecture",
          "Advanced RAG: Query Rewriting, Parent-Child Chunking",
          "RAG Evaluation using Ragas framework",
          "Handling multi-modal context"
        ]
      },
      {
        moduleName: "Module 4: Fine-Tuning LLMs & Deployment",
        duration: "3 Weeks",
        lessons: [
          "Parameter-Efficient Fine-Tuning (PEFT, LoRA)",
          "Quantization techniques (QLoRA, GGUF)",
          "Deploying models with vLLM and Hugging Face",
          "LLM security and Guardrails"
        ]
      }
    ]
  },
  {
    id: "software-dev",
    title: "Software Development & System Design",
    category: "Software Development",
    rating: 4.9,
    reviewsCount: 1820,
    duration: "5 Months",
    lessons: 110,
    enrolledStudents: 11200,
    price: 32999,
    originalPrice: 47999,
    level: "Intermediate",
    certification: "Yes",
    instructor: {
      name: "Tarun Malhotra",
      role: "Principal Architect, ex-Adobe",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&auto=format&fit=crop"
    },
    thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=600&auto=format&fit=crop",
    description: "Master Object-Oriented Programming (OOPs), Data Structures, Algorithms (DSA), Low-Level Design (LLD), and High-Level Design (HLD).",
    features: ["DSA Mock Interviews", "System Architecture Blueprints", "Weekly Live Code Review", "Curated LeetCode lists"],
    curriculum: [
      {
        moduleName: "Module 1: Advanced Data Structures & Algorithms",
        duration: "6 Weeks",
        lessons: [
          "Asymptotic notation and recursion",
          "Trees, Heaps, and Graph Algorithms",
          "Dynamic Programming paradigms",
          "Advanced String matching and Bit manipulation"
        ]
      },
      {
        moduleName: "Module 2: Object-Oriented Design & LLD",
        duration: "4 Weeks",
        lessons: [
          "SOLID principles of software design",
          "Creational, Structural, and Behavioral Design Patterns",
          "UML Diagrams & Class Structures",
          "Case Studies: Design Chess, Parking Lot, Splitwise"
        ]
      },
      {
        moduleName: "Module 3: High-Level Design (HLD)",
        duration: "6 Weeks",
        lessons: [
          "Horizontal vs. Vertical Scaling & Load Balancers",
          "Caching strategies & CDN distribution",
          "Database sharding and replication (SQL vs NoSQL)",
          "Message Queues (Kafka, RabbitMQ) & Event-driven design"
        ]
      },
      {
        moduleName: "Module 4: Real-world Architectures & Microservices",
        duration: "4 Weeks",
        lessons: [
          "Designing Netflix, Uber, and WhatsApp architectures",
          "API Gateways and Service Mesh",
          "Rate Limiters and Distributed Locks",
          "Monitoring and logging (Prometheus, ELK Stack)"
        ]
      }
    ]
  }
];

export const SUCCESS_STORIES = [
  {
    id: "story-1",
    name: "Parth Sharma",
    photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=256&auto=format&fit=crop",
    previousRole: "Non-CS Student, Mechanical Graduate",
    currentRole: "Software Engineer",
    currentCompany: "Google",
    salaryHike: "350%",
    courseTaken: "Full Stack Web Development with MERN",
    details: "Coming from a Mechanical background, coding was completely foreign. Coding Ninjas' structured curriculum and 1:1 doubt resolvers helped me master DS and Web Development step-by-step. The placement portal got me interviews at major product brands. Today, I'm at Google, and I couldn't be happier!"
  },
  {
    id: "story-2",
    name: "Anjali Gupta",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&auto=format&fit=crop",
    previousRole: "QA Engineer, Service Company",
    currentRole: "SDE-2",
    currentCompany: "Amazon",
    salaryHike: "180%",
    courseTaken: "Software Development & System Design",
    details: "I was stuck in a testing job for 3 years, wanting to transition into dev. The System Design modules in this course were phenomenal. Learning SOLID patterns and scaling databases made all the difference in interviews. I cleared the Amazon loop on my first attempt!"
  },
  {
    id: "story-3",
    name: "Vikram Malhotra",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&auto=format&fit=crop",
    previousRole: "Business Analyst",
    currentRole: "Senior Data Scientist",
    currentCompany: "Microsoft",
    salaryHike: "220%",
    courseTaken: "Data Science & Machine Learning Masterclass",
    details: "I had basic experience with Excel, but lacked mathematical depth. The statistics and math modules laid a solid foundation. The hands-on projects, especially building image classification pipelines, gave me solid assets for my portfolio. Got referred to Microsoft directly through a mentor!"
  },
  {
    id: "story-4",
    name: "Rohan Das",
    photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=256&auto=format&fit=crop",
    previousRole: "Junior Developer, Startup",
    currentRole: "AI Engineering Lead",
    currentCompany: "Adobe",
    salaryHike: "290%",
    courseTaken: "Generative AI & LLM Engineering",
    details: "Generative AI is a very fast-moving field, and this course kept me ahead. We built production-grade RAG systems and fine-tuned open-source LLMs. The knowledge of quantization and deployment gave me a huge edge in AI leadership discussions. Strongly recommended!"
  },
  {
    id: "story-5",
    name: "Sneha Reddy",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop",
    previousRole: "Fresh Graduate, Tier-3 College",
    currentRole: "Data Analyst",
    currentCompany: "Flipkart",
    salaryHike: "N/A (First Job: 14 LPA)",
    courseTaken: "Data Analytics Bootcamp",
    details: "As a tier-3 college graduate, campus placements were non-existent. I enrolled in Coding Ninjas. The curriculum SQL modules and Power BI projects helped me build a portfolio. In Flipkart's hiring hackathon, I finished in the top 10 and secured a direct offer!"
  }
];

export const HIRING_PARTNERS = [
  { name: "Google", logo: "https://www.vectorlogo.zone/logos/google/google-ar21.svg" },
  { name: "Amazon", logo: "https://www.vectorlogo.zone/logos/amazon/amazon-ar21.svg" },
  { name: "Microsoft", logo: "https://www.vectorlogo.zone/logos/microsoft/microsoft-ar21.svg" },
  { name: "Adobe", logo: "https://www.vectorlogo.zone/logos/adobe/adobe-ar21.svg" },
  { name: "Flipkart", logo: "https://www.vectorlogo.zone/logos/flipkart/flipkart-ar21.svg" },
  { name: "Paytm", logo: "https://www.vectorlogo.zone/logos/paytm/paytm-ar21.svg" },
  { name: "Walmart", logo: "https://www.vectorlogo.zone/logos/walmart/walmart-ar21.svg" }
];

export const TEAM_MEMBERS = [
  {
    name: "Ankush Singla",
    role: "Co-Founder & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop",
    bio: "Ex-Facebook, IIT Delhi, Stanford. Ankush leads the curriculum design and core coding algorithms content at Coding Ninjas.",
    socials: { linkedin: "#", twitter: "#", github: "#" }
  },
  {
    name: "Kannu Mittal",
    role: "Co-Founder",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop",
    bio: "IIT Delhi graduate. Kannu directs operations, business development, and manages recruitment relationships with our 100+ hiring partners.",
    socials: { linkedin: "#", twitter: "#" }
  },
  {
    name: "Nidhi Agarwal",
    role: "Head of Data Programs",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&auto=format&fit=crop",
    bio: "Ex-Amazon Data Scientist. Nidhi design courses related to SQL, Python, Tableau and predictive analytics.",
    socials: { linkedin: "#", github: "#" }
  },
  {
    name: "Siddharth Bhasin",
    role: "Director of Artificial Intelligence",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=256&auto=format&fit=crop",
    bio: "Ex-Microsoft AI engineer. Siddharth spearheads our Machine Learning, NLP, Computer Vision, and Generative AI modules.",
    socials: { linkedin: "#", twitter: "#", github: "#" }
  }
];

export const BLOGS = [
  {
    id: "blog-1",
    title: "The Ultimate MERN Stack Roadmap for 2026",
    excerpt: "Discover the path to becoming a highly paid MERN Stack developer, including advanced routing, server security, and cloud deployment frameworks.",
    content: "The web development landscape continues to evolve rapidly. In 2026, the MERN (MongoDB, Express, React, Node) stack remains one of the most popular combinations for full stack engineering. To stand out, developers must look beyond simple CRUD applications. Today's roadmap requires mastering TypeScript integration, GraphQL architectures, automated CI/CD pipelines, and micro-frontend structures. In this comprehensive guide, we map out month-by-month objectives, critical repositories to build, and deployment practices utilizing serverless hosting on Vercel and AWS Container registries.",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    category: "Full Stack Development",
    tags: ["React", "NodeJS", "Roadmap", "2026"],
    author: "Ankush Singla",
    date: "June 12, 2026",
    readTime: "7 Min Read"
  },
  {
    id: "blog-2",
    title: "How to Build a Custom RAG System with OpenAI & Pinecone",
    excerpt: "A step-by-step technical guide to building and deploying a Retrieval-Augmented Generation system using LangChain, Vector Databases, and GPT-4.",
    content: "Retrieval-Augmented Generation (RAG) is transforming how organizations interact with private knowledge bases. By combining the natural language capability of LLMs with optimized semantic search engines, RAG cuts down hallucinations. In this article, we explain the mechanics of vector embeddings, document chunking sizes, and vector retrieval calculations. We implement a working python model connecting LangChain libraries with Pinecone vector indices to serve instant, contextual replies over 500+ private source documents.",
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=600&auto=format&fit=crop",
    category: "Generative AI",
    tags: ["AI", "OpenAI", "Pinecone", "RAG"],
    author: "Dr. Aditya Sen",
    date: "June 8, 2026",
    readTime: "12 Min Read"
  },
  {
    id: "blog-3",
    title: "Demystifying System Design: Monoliths to Microservices",
    excerpt: "Understand structural design differences, when to scale horizontally, and how to manage distributed transactions and service consistency.",
    content: "Scaling applications to serve millions of users requires complex architecture. Many developers understand how to code individual routes, but struggle when asked to explain how to scale system components. We outline the key concepts: load balancing algorithms, database partitioning, read-heavy caching using Redis, message queues (Kafka vs. RabbitMQ), and microservices configuration. Read this to prepare for LLD and HLD rounds at top product companies.",
    coverImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
    category: "Software Development",
    tags: ["System Design", "Microservices", "Scaling", "AWS"],
    author: "Tarun Malhotra",
    date: "May 28, 2026",
    readTime: "9 Min Read"
  },
  {
    id: "blog-4",
    title: "5 SQL Optimization Tips for Large-Scale Databases",
    excerpt: "Stop writing slow queries. Learn how index layouts, execution plan analysis, and partition schemes can speed up data retrieval by 10x.",
    content: "Slow database queries can ruin the user experience. As data grows, naive query patterns lead to bottlenecked execution times. In this guide, we dive deep into database indexes (B-Trees and Hash indexes), showing how composite index structures operate. We also analyze SQL execution plans using 'EXPLAIN ANALYZE', explain why nested loops slow down joins, and provide query refactoring tips to increase execution speeds instantly.",
    coverImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=600&auto=format&fit=crop",
    category: "Data Analytics",
    tags: ["SQL", "Databases", "Performance", "DataScience"],
    author: "Nidhi Agarwal",
    date: "May 15, 2026",
    readTime: "6 Min Read"
  }
];

export const FAQS = [
  {
    category: "General",
    question: "Do I need prior coding experience to join Coding Ninjas?",
    answer: "No, most of our foundation courses (like Full Stack MERN Development or Data Analytics) start from absolute scratch. We teach programming fundamentals, variables, and loops before moving to advanced development topics."
  },
  {
    category: "General",
    question: "How do 1:1 doubt resolvers work?",
    answer: "Whenever you get stuck while solving coding problems, you can raise a doubt ticket on our portal. A dedicated teaching assistant (TA) will connect with you via chat, voice, or audio screen share within 15 minutes to help resolve your bug."
  },
  {
    category: "Placements",
    question: "What is your placement assistance program?",
    answer: "Once you complete 60% of your course and pass the basic mock interviews, you get access to our dedicated job portal. We have direct partnerships with 100+ top companies (including Google, Amazon, Adobe) who recruit our graduates. We also provide resume-building reviews and LinkedIn profiling sessions."
  },
  {
    category: "Placements",
    question: "Is there a certification provided at the end of the course?",
    answer: "Yes, you receive an industry-recognized course completion certificate signed by the instructors. If you finish with a high score in assignments, you are awarded a Certificate of Excellence, which is highly valued by recruiters."
  },
  {
    category: "Pricing",
    question: "Do you offer EMIs or flexible payment plans?",
    answer: "Yes, we offer 0% cost EMIs with leading financial partners. You can split the course fee into monthly payments of 3, 6, 9, or 12 months with no extra interest charges."
  }
];
