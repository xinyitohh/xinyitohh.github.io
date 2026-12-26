import taggoArchitecture from "/assets/projects/taggo-architecture.png";
import mediBookArchitecture from "/assets/projects/medibook-architecture.png";

import taggoMobileHome from "/assets/projects/taggo/mobile-home.jpg";
import taggoMobileSearch from "/assets/projects/taggo/mobile-search.png";
import taggoMobileBarcode from "/assets/projects/taggo/mobile-barcode.png";
import taggoMobileProduct from "/assets/projects/taggo/mobile-product.png";
import taggoMobileChatbot from "/assets/projects/taggo/mobile-chatbot.png";
import taggoMobileShoppingList from "/assets/projects/taggo/mobile-shopping-list.png";
import taggoMobileOptimization from "/assets/projects/taggo/mobile-optimization.png";
import taggoAdminDashboard from "/assets/projects/taggo/admin-dashboard.png";
import taggoAdminProducts from "/assets/projects/taggo/admin-products.png";
import taggoAdminPrices from "/assets/projects/taggo/admin-prices.png";
import taggoMerchantDashboard from "/assets/projects/taggo/merchant-dashboard.png";
import taggoMerchantAnalytics from "/assets/projects/taggo/merchant-analytics.png";

import mediBookAdmin from "/assets/projects/medibook/medibook_admin.png";
import mediBookNotification from "/assets/projects/medibook/medibook_notification.png";
import mediBookChatbot1 from "/assets/projects/medibook/medibook_chatbot1.png";
import mediBookChatbot2 from "/assets/projects/medibook/medibook_chatbot2.png";
import mediBookChatbot3 from "/assets/projects/medibook/medibook_chatbot3.png";
import mediBookChatbot4 from "/assets/projects/medibook/medibook_chatbot4.png";
import mediBookReport1 from "/assets/projects/medibook/medibook_report1.png";
import mediBookReport2 from "/assets/projects/medibook/medibook_report2.png";

export const HERO_CONTENT = `Fullstack Developer working with Go and Flutter, and a Software Engineering graduate (CGPA 3.66). I own a Flutter calling app at DLHA Tech, and previously shipped features in two live fintech apps at iFAST Global Hub AI.`;

export const ABOUT_TEXT = `Software Engineering graduate from APU (CGPA 3.66). I'm now a Fullstack Developer at DLHA Tech, working across Go services, web and a Flutter mobile app. Before that I interned at iFAST Global Hub AI, building Flutter features for fintech apps across Singapore and the UK. Mobile development is what I enjoy most. I'm passionate about what I do and love inspiring others with it. (just like how others inspired me!)
Outside of coding, I like to be in natural surroundings ^_^`;

export const EXPERIENCES = [
  {
    type: "work",
    year: "Aug 2026 – Present",
    role: "Fullstack Developer",
    company: "DLHA Tech Sdn Bhd",
    description: `I work on two products: an AI API gateway (Go, Vue) and a calling and messaging product, where I own the Flutter mobile app, now in pre-launch development. I have contributed to 180+ tasks across frontend, backend, mobile and infrastructure.`,
    points: [
      "Improved call reliability: traced first-call timeouts to a blocking call server and cut the longest dialling wait from over 30 seconds to a few seconds.",
      "Built a three-tier Android release pipeline that sends each build to testers automatically.",
      "Built a RAG docs assistant with hybrid search, measured with a 65-question test set.",
    ],
    highlights: [
      {
        title: "Calling and messaging",
        points: [
          "Traced first-call timeouts to a call server that blocked while sending data. The longest dialling wait dropped from over 30 seconds to a few seconds.",
          "Fixed endless ringing, double ringing, stale incoming-call alerts and duplicate call records.",
          "Made calls ring on every device at once, stop everywhere when one device declines, and wake the Android app from the background.",
          "Added voicemail for unanswered calls, with transcripts and translation.",
          "Fixed failed-SMS handling and stuck number purchases, and delivered texts between the product's own numbers directly.",
          "Extended the backend from one phone-number provider to several, with per-call routing, backup providers and price comparison (in testing).",
        ],
      },
      {
        title: "Flutter mobile app",
        points: [
          "Redesigned the SMS inbox, chat, call history and number status screens, with search, pinned chats and saved drafts.",
          "Connected Flutter to native Android code in Kotlin through MethodChannel, for incoming-call screens, background calling and runtime permissions.",
          "Restructured the app code, splitting the calling module and unifying server requests.",
          "Hardened the app before launch, including encrypted local contacts and drafts, and fewer permissions.",
          "Tested calls, voicemail, SMS, payments and number expiry on real phones.",
        ],
      },
      {
        title: "Release and monitoring",
        points: [
          "Built a three-tier Android release pipeline on GitHub Actions: a local Mac runner first (fastest and free), then Codemagic, then GitHub-hosted Linux.",
          "Sent each build to testers automatically with release notes, and added optional and forced in-app updates.",
          "Set up Sentry with personal data filtered out, and admin pages for app stability, server logs and call quality.",
        ],
      },
      {
        title: "AI assistant and support",
        points: [
          "Built a RAG docs assistant with hybrid BM25 and vector search, streaming answers, an answer cache and fallback models, measured with a 65-question test set.",
          "Built a support ticketing system with a two-pane agent workspace, live updates, attachments and automatic replies in the customer's language.",
          "Set up a searchable English and Chinese docs site with setup guides and tutorial videos.",
        ],
      },
      {
        title: "Web, admin and payments",
        points: [
          "Rebuilt the model marketplace, sign-up flow and user dashboard from design files, for desktop and mobile.",
          "Built six admin report pages covering user growth, usage and revenue.",
          "Synced Stripe refunds automatically and fixed redemption-code issues.",
          "Compared 15+ payment gateways and two rounds of content moderation models to support team decisions.",
        ],
      },
    ],
    technologies: ["Go", "Vue", "Flutter", "Kotlin", "Stripe", "RAG", "Codemagic", "Sentry"],
  },
  {
    type: "work",
    year: "May 2025 – Sep 2025",
    role: "Mobile Application Developer Intern",
    company: "iFAST Global Hub AI",
    description: `Built Flutter features for two production fintech apps, iFAST Global Bank and FSMOne Singapore, in Agile sprints.`,
    points: [
      "Delivered the currency converter, beneficiary management, bond range orders and account opening enhancements.",
      "Independently researched and implemented a complex scroll-over-fullscreen drawer effect for a pre-login UI revamp, delivered within a 2-week timeline; implementation adopted in production.",
      "Proposed and implemented an in-place scroll-to-top interaction for the FAQ search experience to replace a legacy popup design; solution was reviewed, approved, and shipped.",
      "Traced a localization date formatting bug across multiple languages to a shared core library; communicated findings, resulting in appropriate escalation and resolution.",
      "Diagnosed an Android SDK 35/36 edge-to-edge configuration issue; independently researched and implemented the correct opt-out solution, clearing a blocker for the team.",
    ],
    technologies: ["Flutter", "Dart", "Jira", "GitLab", "Agile/Scrum"],
  },
  {
    type: "other",
    role: "Freelance Full-Stack Developer",
    company: "Eduplan",
    description: `Rebuilt a study-planning platform for students in Malaysia from scratch, as the only developer. Work that ran on Google Sheets and Apps Script now sits in one system for students, staff, schools and event partners.`,
    points: [
      "Designed role-based consoles for staff, schools and event partners, covering applications, approvals, publishing and reports.",
      "Built AI reading of school brochures (about 30 seconds each) for staff to approve, instead of typing them in by hand.",
      "Raised home page mobile PageSpeed from the original site's 85 to 99–100 (lab tests).",
    ],
    highlights: [
      {
        title: "Student platform",
        points: [
          "Course, school and scholarship search, side-by-side comparison, and scholarship matching based on exam results.",
          "Student accounts, a seven-step application with autosaved drafts, and progress tracking.",
          "An AI study assistant with streaming answers and in-chat actions, and consent-first ID and results scanning.",
          "English, Chinese and Malay throughout, plus mini games with points and leaderboards.",
        ],
      },
      {
        title: "Staff, school and partner consoles",
        points: [
          "Separate roles for counsellors, editors, admins, schools and event partners, enforced by database security rules.",
          "A staff console with dashboards, application review, internal notes, status timelines, catalogue editing and CSV export.",
          "A school portal where schools upload documents and staff approve each change before it is published.",
          "An education fair system with seat booking, booth applications, QR check-in and organiser reports.",
        ],
      },
      {
        title: "Less manual work",
        points: [
          "AI reads a school brochure in about 30 seconds and drafts the rows for staff to approve, instead of typing them in by hand.",
          "Each value carries a page number and confidence score, so staff only check the doubtful ones.",
          "Approved edits appear on the public site in about 4 seconds, without a redeploy.",
        ],
      },
      {
        title: "Infrastructure and performance",
        points: [
          "Set up Firebase Auth, Firestore, Hosting and security rules, with separate development and live projects.",
          "Built Cloudflare Workers for chat, events, payments (sandbox), scanning, notifications and the school portal.",
          "Set up Cloudinary for media, and email with automatic failover between providers.",
          "Automated releases with GitHub Actions, and capped paid AI calls so costs cannot run away.",
          "Raised home page mobile PageSpeed from the original site's 85 to 99–100, and cut LCP from 2.8 s to 1.1 s (lab tests).",
        ],
      },
      {
        title: "Working with the client",
        points: [
          "Worked daily with a non-technical co-founder, turning briefs into requirements, task lists and proposals.",
          "Explained technical options and costs in plain language, and wrote progress reports, user manuals and help videos.",
        ],
      },
    ],
    technologies: ["Next.js", "TypeScript", "Firebase", "Cloudflare Workers", "Cloudinary", "GitHub Actions"],
  },
  {
    type: "other",
    year: "Mar 2026 – Jul 2026",
    role: "Coding & Robotics Trainer",
    company: "Eduvision",
    description: `Taught a weekly coding and robotics ECA class to primary students at an international school in KL using VEXcode VR.`,
    points: [
      "Guided students through virtual robotics programming challenges.",
      "Built problem-solving and computational thinking skills in a fun, gamified environment.",
    ],
    technologies: ["VEXcode VR", "Robotics", "STEM Education"],
  },
  {
    type: "other",
    year: "Jan 2026 – Jul 2026",
    role: "STEM Coding Tutor",
    company: "Twin Bears Art Studio",
    description: `Delivered a weekly Coding & Crafting STEM ECA class using micro:bit for primary students at an international school in KL.`,
    points: [
      "Translated technical programming and electronics concepts for non-technical audiences.",
      "Made hands-on hardware coding accessible and engaging for young learners.",
    ],
    technologies: ["micro:bit", "STEM Education"],
  },
  {
    type: "other",
    year: "Nov 2025 – Feb 2026",
    role: "Part-Time Python Tutor",
    company: "Elixir Lab · Remote (Singapore)",
    description: `Designed and delivered a Python coding curriculum for primary school students in Singapore, taught remotely via live Zoom classes.`,
    points: [
      "Pioneered the curriculum for a new pilot program at a traditional tuition centre.",
      "Created engaging slide decks and project-based lessons to simplify complex concepts.",
      "Introduced AI and computational thinking concepts to beginners through interactive exercises.",
    ],
    technologies: ["Python", "Teaching", "Curriculum Design"],
  },
  {
    type: "other",
    year: "Apr 2024 – Dec 2025",
    role: "Enterprise Student Ambassador",
    company: "Asia Pacific University",
    description: `Supported the planning and execution of campus entrepreneurship initiatives, including Startup Weekend.`,
    points: [
      "Assisted with event logistics and participant coordination.",
      "Ensured smooth operations for various student innovation events.",
    ],
    technologies: ["Event Coordination", "Logistics", "Teamwork"],
  },
];

export const PROJECTS = [
  {
    featured: true,
    title: "Taggo — Grocery Price Comparison Platform",
    subtitle: "Final Year Project · 2026",
    description: `Taggo is a full-stack, crowdsourced grocery price comparison platform designed to solve the problem of fragmented supermarket pricing in Malaysia.

The system features a Flutter mobile app for consumer searches, a Next.js admin and merchant dashboard, and a Spring Boot REST API backend. Community-driven price submissions are validated through statistical anomaly detection, user trust scores, and peer reviews.

Data is managed using NeonDB (PostgreSQL) for product and price history, with Elasticsearch powering the product search. Image uploads go through Cloudflare R2. Firebase Auth handles authentication across all clients. Resend powers merchant email notifications.

Features a dual-provider AI chatbot (Gemini + DeepSeek) that extracts keywords from natural language queries to search live prices, with an agentic basket planner for budget-based shopping suggestions. Also integrates Google Places API for store enrichment and Open Food Facts for product data. Mobile CI/CD is automated via Codemagic, with Sentry for real-time error tracking.`,
    architectureDesc: `Three-tier architecture: Flutter mobile + Next.js admin/merchant dashboard on the frontend (deployed on Vercel), Spring Boot REST API backend (hosted on Railway), and NeonDB (PostgreSQL) + Elasticsearch on the data layer. Firebase Auth secures all clients. Cloudflare R2 handles image storage. Dual-provider AI chatbot (Gemini + DeepSeek) with agentic basket planning. Google Places API and Open Food Facts enrich product and store data. Resend handles email. Sentry for observability. Codemagic + GitHub for mobile CI/CD.`,
    technologies: [
      "Flutter",
      "Spring Boot",
      "Next.js",
      "PostgreSQL",
      "Elasticsearch",
      "Firebase",
      "Cloudflare R2",
      "Gemini AI",
      "DeepSeek",
      "Codemagic",
      "Sentry",
      "Railway",
      "Vercel",
    ],
    screenshots: [
      {
        src: taggoMobileHome,
        label: "Compare prices across supermarkets",
        device: "mobile",
      },
      {
        src: taggoMobileSearch,
        label: "Instant product search",
        device: "mobile",
      },
      {
        src: taggoMobileBarcode,
        label: "Scan barcodes for instant results",
        device: "mobile",
      },
      { src: taggoMobileProduct, label: "Product details", device: "mobile" },
      {
        src: taggoMobileChatbot,
        label: "Gemini AI chatbot with Text-to-SQL",
        device: "mobile",
      },
      {
        src: taggoMobileShoppingList,
        label: "Smart shopping list management",
        device: "mobile",
      },
      {
        src: taggoMobileOptimization,
        label: "Shopping lists optimization",
        device: "mobile",
      },
      { src: taggoAdminDashboard, label: "Admin dashboard", device: "desktop" },
      {
        src: taggoAdminProducts,
        label: "Product management",
        device: "desktop",
      },
      {
        src: taggoAdminPrices,
        label: "Price monitoring & management",
        device: "desktop",
      },
      {
        src: taggoMerchantDashboard,
        label: "Merchant dashboard with insights",
        device: "desktop",
      },
      {
        src: taggoMerchantAnalytics,
        label: "Sales analytics & reporting",
        device: "desktop",
      },
    ],
    architectureImg: taggoArchitecture,
  },
  {
    featured: true,
    title: "MediBook — Healthcare Appointment System",
    subtitle:
      "Designing and Developing Applications on Cloud (DDAC) · 2026",
    description: `MediBook is a scalable, production-ready healthcare appointment system built as a comprehensive cloud computing project on AWS.

Intentionally engineered to go far beyond baseline academic requirements, the system simulates a real-world enterprise-grade AWS environment. Patients can securely book appointments, interact with an AI-powered health assistant, and receive automated appointment reminders via email.

The patient-facing AI chatbot (Amazon Lex + Bedrock Claude) enables appointment booking through natural conversation — selecting specialty, choosing a doctor, and confirming a time slot. Doctors get an AI chat assistant grounded in uploaded medical reports, powered by a Report Analysis pipeline (Textract → Comprehend Medical → Bedrock Claude) that extracts and structures clinical data for context-aware responses.`,
    architectureDesc: `ASP.NET backend containerised via Docker, stored in Amazon ECR, and deployed to Elastic Beanstalk. The React frontend is hosted on S3 and distributed globally via CloudFront, with Route 53 DNS and ACM SSL. A fully automated GitHub Actions CI/CD pipeline handles zero-touch deployments and CloudFront cache invalidations, with Terraform managing infrastructure as code (remote state on S3 + DynamoDB lock).

Report Analysis: doctors trigger analysis on demand — the system OCRs the document via Textract, extracts medical entities and relationships via Comprehend Medical, and generates a clinical AI summary via Bedrock Claude, all saved to the database.

Doctor AI chat: when chatting about a report, the system retrieves the OCR text, extracted medical entities, and AI summary, attaches them as context to Bedrock Claude, and answers the doctor's questions grounded in the report's content.

Patient chatbot: Amazon Lex routes intents — booking requests invoke a Lambda that calls back to the ASP.NET API, while health Q&A and fallback intents go to Bedrock Claude. Automated reminder pipeline: EventBridge (cron) triggers a Lambda that queues messages via SQS, which a Send Lambda consumes to dispatch emails through Resend. Data stored in RDS PostgreSQL with S3 for file uploads and CloudWatch for monitoring.`,
    technologies: [
      "AWS",
      "ASP.NET",
      "React",
      "Docker",
      "GitHub Actions",
      "Terraform",
      "Amazon Lex",
      "Bedrock",
      "Textract",
      "Comprehend Medical",
      "EventBridge",
      "Lambda",
      "SQS",
      "RDS",
      "CloudFront",
      "Resend",
      "CI/CD",
    ],
    screenshots: [
      { src: mediBookChatbot1, label: "Patient AI chatbot", device: "desktop" },
      {
        src: mediBookChatbot2,
        label: "Symptoms identification",
        device: "desktop",
      },
      { src: mediBookChatbot3, label: "Select specialty", device: "desktop" },
      { src: mediBookChatbot4, label: "Select time slot", device: "desktop" },
      { src: mediBookReport1, label: "Report analysis", device: "desktop" },
      { src: mediBookReport2, label: "Doctor AI chat", device: "desktop" },
      { src: mediBookAdmin, label: "Admin dashboard", device: "desktop" },
      {
        src: mediBookNotification,
        label: "Notifications management",
        device: "desktop",
      },
    ],
    architectureImg: mediBookArchitecture,
  },
  {
    title: "Direct Booking AI Assistant POC",
    description:
      "Identified a business pain point for a local glamping hostel losing 20% of revenue to third-party booking platforms. Pitched and developed a technical Proof-of-Concept (POC) for a direct booking flow featuring a WhatsApp AI chatbot to automate inquiries and reservations.",
    technologies: ["Flutter", "n8n", "Twilio", "WhatsApp API"],
  },
];

export const BOOKS = [
  {
    title: "Spring Start Here",
    author: "Laurențiu Spilcă",
    status: "reading",
    cover: "https://www.oreilly.com/covers/urn:orm:book:9781617298691/300w/",
  },
  {
    title: "Head First Design Patterns",
    author: "Eric Freeman et al.",
    status: "reading",
    cover: "https://www.oreilly.com/covers/urn:orm:book:9781492077992/300w/",
  },
  {
    title: "Grokking Algorithms",
    author: "Aditya Bhargava",
    status: "read",
    cover:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFtIwyxZO45WugxJXK4P1VfnZzDO-U2PaypA&s",
  },
  {
    title: "System Design Interview",
    author: "Alex Xu",
    status: "queued",
    cover:
      "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1592265780i/54109255.jpg",
  },
  {
    title: "Head First Software Architecture",
    author: "Neal Ford et al.",
    status: "queued",
    cover: "https://www.oreilly.com/covers/urn:orm:book:9781098134341/300w/",
  },
  {
    title: "Flutter Engineering",
    author: "Majid Hajian",
    status: "queued",
    cover:
      "https://m.media-amazon.com/images/I/4112c8SJ2OL._SY445_SX342_FMwebp_.jpg",
  },
];

export const CERTIFICATIONS = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "May 2026",
    badgeUrl:
      "https://www.credly.com/badges/16677254-c540-41c6-b49f-79f7101629e8/public_url",
    badgeImg:
      "https://images.credly.com/size/340x340/images/00634f82-b07f-4bbd-a6bb-53de397fc3a6/image.png",
  },
];

export const SKILLS = {
  Languages: [
    "Go",
    "Python",
    "Java",
    "Dart",
    "JavaScript",
    "C#",
    "C++",
    "SQL",
    "HTML/CSS",
  ],
  "Frameworks & Tools": [
    "Flutter",
    "Spring Boot",
    "Next.js",
    "React",
    "Vue",
    "ASP.NET",
    "Tailwind CSS",
    "PostgreSQL",
    "Redis",
    "Docker",
    "Terraform",
    "GitHub Actions",
    "Codemagic",
    "Firebase",
    "Cloudflare",
    "Sentry",
  ],
  "Cloud (AWS)": [
    "Elastic Beanstalk",
    "S3",
    "RDS",
    "CloudFront",
    "Route 53",
    "Lambda",
    "API Gateway",
    "Lex",
    "Bedrock",
    "EventBridge",
    "SQS",
    "ECR",
    "CloudWatch",
  ],
  Concepts: [
    "Agile/Scrum",
    "AI-Native Development",
    "RAG",
    "RESTful APIs",
    "CI/CD",
    "Serverless Architecture",
    "Cloud-Native Design",
    "OOP",
  ],
};
