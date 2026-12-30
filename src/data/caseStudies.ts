export type Category = "Enterprise & Banking" | "AI & Automation" | "Consumer & SaaS" | "Client Website" | "Health";

export interface CaseStudy {
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  architectureBreakdown?: { label: string; details: string }[];
  evolution?: { phase: string; details: string }[];
  outcome: string;
  role?: string;
  learnings?: string[];
  stack: string[];
  category: Category;
  categories?: Category[];
  liveUrl?: string;
  githubUrl?: string;
  availableOnRequest?: boolean;
  status: "Live" | "MVP" | "In Progress" | "Pre-launch" | "Approved" | "Demo" | "Built";
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "cozy-health",
    title: "Cozy Health",
    tagline: "A mental health app for continuous care, built on contract for a client",
    problem:
      "Support often stops between appointments. A person's moods, triggers and coping happen day to day, and a clinician only hears about them if the person remembers and chooses to share.",
    solution:
      "A mobile app for daily check-ins, mood tracking, journaling and coping tools. People choose whether to share with a connected provider, who sees those check-ins on a dashboard. Sharing starts switched off and can be changed at any time.",
    architectureBreakdown: [
      { label: "Mobile app", details: "Daily check-ins, mood tracking, journaling and coping tools, with sharing controlled by the person using it." },
      { label: "Provider dashboard", details: "A web view where a connected clinician sees what a person has chosen to share." },
      { label: "Admin CMS", details: "The team updates content on both the mobile app and the landing page from one place, without a developer." },
      { label: "Backend and APIs", details: "The services behind the app, the dashboard and the CMS." },
      { label: "Website", details: "The public landing page with the waitlist, at cozyhealth.org." },
    ],
    outcome:
      "Pre-launch: the website is live with a waitlist open, and the mobile app is listed as coming soon on the App Store and Google Play.",
    role: "Contract developer. I worked on the mobile app, provider dashboard, admin CMS, backend and APIs, and the marketing website.",
    stack: [],
    category: "Health",
    categories: ["Health"],
    liveUrl: "https://cozyhealth.org",
    status: "Pre-launch",
  },
  {
    slug: "maison-darlington",
    title: "Maison Darlington",
    tagline: "Restaurant ordering website with an admin dashboard for menu and price updates",
    problem:
      "Maison Darlington constantly struggled with outdated online menus and pricing. Updating prices manually required either calling a developer every time (which was slow and costly) or editing raw code files directly (which risked breaking the site). As a result, the website quickly fell out of sync with kitchen reality, causing customer frustration over unavailable items and incorrect pricing.",
    solution:
      "Built a fast, custom e-commerce web application using React, Tailwind CSS, and Vite, with a custom admin dashboard. The owner changes menu prices and delivery fees there, staff mark dishes as sold out, and the website shows the update without any code change.",
    architectureBreakdown: [
      {
        label: "Frontend & Shopping Cart (React + Vite + Tailwind)",
        details: "A menu with category filtering, item options and a shopping cart, built with React, Vite and Tailwind CSS for phones and desktops."
      },
      {
        label: "Admin Dashboard & Role-Based Access",
        details: "A custom dashboard for managing dish, size and extra prices, delivery fees and sold-out items. Access depends on role: staff can mark dishes sold out but cannot change prices, and only the owner can change delivery fees."
      },
      {
        label: "WhatsApp Order Checkout Engine",
        details: "Customers review their cart items and click 'Checkout', which automatically formats the entire order breakdown, delivery details, and price totals into a direct, pre-populated WhatsApp confirmation message to the restaurant."
      },
      {
        label: "Edge Infrastructure (Cloudflare & GitHub Pages)",
        details: "Configured Cloudflare for global DNS management, edge caching, and SSL. The site deploys automatically through GitHub Pages."
      }
    ],
    evolution: [
      {
        phase: "V1 (Static Menu Architecture)",
        details: "Launched the initial version with a hardcoded React menu. The client still depended on developer pull requests every time ingredient costs shifted or seasonal dishes were introduced."
      },
      {
        phase: "V2 (Custom Google Sheets CMS Integration)",
        details: "Connected the menu to Google Sheets, turning menu updates from a developer request into an edit the restaurant owner could make."
      },
      {
        phase: "V3 (Speed and Mobile SEO)",
        details: "Ran Core Web Vitals and PageSpeed audits. Added image compression, WebP images, code splitting, and Cloudflare caching headers. Raised the mobile PageSpeed score from 63 to 84."
      },
      {
        phase: "V4 (Admin Dashboard Upgrade)",
        details: "Replaced the spreadsheet with a custom admin dashboard with role-based access. The mobile PageSpeed score is now about 96."
      }
    ],
    outcome:
      "Live at maidarlington.com. The restaurant owner updates prices from the admin dashboard without writing any code, and the mobile PageSpeed score went from 63 to about 96.",
    role:
      "Sole Full-Stack & Infrastructure Engineer. Architected and developed the complete React/Vite frontend, built the admin dashboard, designed the WhatsApp checkout pipeline, and managed all Cloudflare DNS, CDN, and CI/CD infrastructure.",
    learnings: [
      "Designing an admin dashboard that lets a client run their own menu, with access set by role",
      "Improving Core Web Vitals and caching with Cloudflare",
      "Designing a WhatsApp checkout that sends the whole order in one message"
    ],
    stack: [
      "React.js",
      "Tailwind CSS",
      "Vite",
      "Admin Dashboard",
      "Role-Based Access Control",
      "Cloudflare CDN",
      "WhatsApp API",
      "GitHub Pages",
      "Core Web Vitals"
    ],
    category: "Client Website",
    categories: ["Client Website"],
    liveUrl: "https://maidarlington.com",
    status: "Live",
  },
  {
    slug: "invoice-agent",
    title: "InvoiceAgent",
    tagline: "Full-stack receivables management platform with real-time tracking and AI-powered follow-up workflows",
    problem:
      "Companies lose significant revenue and cash flow to overdue invoices because follow-ups are manual, inconsistent, and time-consuming. Finance teams spend hours tracking which invoices need attention across disjointed spreadsheets, manually drafting reminder emails, and chasing clients without centralized visibility into payment status.",
    solution:
      "Architected and built an end-to-end receivables management platform that automates the entire invoice lifecycle. Businesses upload invoices, track real-time payment status via webhooks, and use a Gemini AI engine that analyzes overdue patterns and client history to trigger context-aware follow-up reminders non-blockingly.",
    architectureBreakdown: [
      {
        label: "Backend Architecture (Java 17 & Spring Boot)",
        details: "Designed the complete receivables lifecycle engine including invoice ingestion, stateful payment status tracking, automated cron-based reminder scheduling, and secure webhook endpoints for real-time payment notifications. Built asynchronous task processing pipelines so reminder dispatch and AI inference never block core API threads. Implemented stateless JWT authentication and role-based access control (RBAC)."
      },
      {
        label: "Operational Dashboards (React)",
        details: "Built responsive operational dashboards displaying live invoice status matrices, historical payment timelines, automated communication threads, and AI-recommended actions. Designed with a focus on immediate clarity so finance officers can identify high-priority overdue accounts at a glance."
      },
      {
        label: "AI Escalation Engine (Gemini API)",
        details: "Integrated Google's Gemini API directly into the escalation decision loop. Rather than sending generic, repetitive reminders, the AI evaluates invoice age, historical client payment behavior, and transaction amounts to recommend personalized escalation strategies (e.g., gentle reminder, formal managerial escalation, or collections referral)."
      },
      {
        label: "Infrastructure & Reliability Pipeline",
        details: "Engineered real-time webhook handlers for instant payment reconciliation. Built robust error handling, exponential backoff retries for failed email dispatches, and structured logging."
      }
    ],
    evolution: [
      {
        phase: "V1 → V2 (Real-Time Webhook Reconciliation)",
        details: "Started with basic cron-based reminder scheduling. Upgraded the architecture by adding real-time webhook support to listen for instant payment gateway notifications instead of polling. This removed the delay and cut down false-alarm reminders."
      },
      {
        phase: "V2 → V3 (Intelligent Gemini AI Escalation)",
        details: "Integrated the Gemini API for smart prioritization. Initially, the system dispatched identical reminders for every overdue invoice. In V3, the AI analyzes transaction value and client history to tailor the follow-up tone and priority—so high-value accounts get the right follow-up."
      },
      {
        phase: "Production Observability & Resilience",
        details: "Implemented structured production logging, comprehensive error tracking, and automated retries for failed background tasks."
      }
    ],
    outcome:
      "A working platform that tracks invoices and uses AI to suggest how to follow up, with dashboards for finance teams.",
    role:
      "Sole Full-Stack & AI Engineer. Architected the Java 17/Spring Boot backend, designed the PostgreSQL schema and async pipelines, built the React frontend dashboards, and engineered the Gemini AI prompt and evaluation workflows.",
    learnings: [
      "Running slow work such as AI calls in the background in Spring Boot",
      "Using an AI model inside a financial workflow while keeping the rules in code",
      "Webhooks architecture and idempotency handling for real-time payment status reconciliation"
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "Gemini API",
      "JWT Auth",
      "Webhooks",
      "Async Pipelines",
      "Tailwind CSS"
    ],
    category: "AI & Automation",
    categories: ["AI & Automation", "Consumer & SaaS"],
    status: "Built",
  },
  {
    slug: "cmr-system",
    title: "CMR System (Union Bank)",
    tagline: "Customer management and reporting platform for a bank",
    problem:
      "Customer information was spread across separate places, so staff spent time putting it together by hand before they could serve a customer or build a report.",
    solution:
      "A web platform that brings customer information together in one place, with dashboards and reporting. Built with Java, Spring Boot and PostgreSQL.",
    architectureBreakdown: [
      {
        label: "APIs",
        details: "REST APIs in Java and Spring Boot, with documentation for the teams using them."
      },
      {
        label: "Access control",
        details: "People see only what their role allows."
      },
      {
        label: "Delivery and monitoring",
        details: "Automated testing and deployment, with monitoring and central logging."
      }
    ],
    outcome:
      "Approved for organisation-wide use at Union Bank, after I presented it to the CIO and CTO.",
    role:
      "Java Backend Engineer, working across the APIs, data, access control, deployment and monitoring.",
    learnings: [
      "Building to banking security and compliance standards",
      "Explaining technical decisions to senior leadership"
    ],
    stack: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "REST APIs",
      "JWT Auth",
      "Jenkins CI/CD",
      "Docker",
      "Terraform IaC",
      "Prometheus",
      "ELK Stack"
    ],
    category: "Enterprise & Banking",
    categories: ["Enterprise & Banking"],
    availableOnRequest: false,
    status: "Approved",
  },
  {
    slug: "iroko-ai",
    title: "IROKO AI Compliance Platform",
    tagline: "Regulatory compliance intelligence and automated rule evaluation platform for microfinance banks",
    problem:
      "Microfinance banks manually track regulatory compliance across thousands of daily transaction records using fragmented spreadsheets. Without a centralized automated evaluation system, regulatory violations go unnoticed until expensive Central Bank or external audits catch them, exposing banks to severe fines and operational risks.",
    solution:
      "Built a compliance platform that ingests raw banking transaction data and evaluates it in real-time against configurable regulatory rules to flag potential violations before audit cycles. Features automated compliance audit report generation and an extensible rule engine.",
    architectureBreakdown: [
      {
        label: "Compliance Rule Engine (RESTful APIs)",
        details: "Designed high-performance REST APIs capable of ingesting batch transaction streams and executing them against modular regulatory evaluation criteria (e.g., flagging unverified account transfers >$10k or detecting structuring patterns)."
      },
      {
        label: "Dynamic Configuration Architecture",
        details: "Engineered a decoupled, configurable rule execution engine. Instead of hardcoding regulatory thresholds into backend application code, the system allows compliance officers and admins to dynamically add, modify, and tune compliance rules on the fly."
      },
      {
        label: "Data Modeling & Audit Reporting",
        details: "Architected relational PostgreSQL data models optimized for transactional time-series queries and rapid aggregation, enabling one-click generation of comprehensive, audit-ready compliance reports for regulatory bodies."
      }
    ],
    evolution: [
      {
        phase: "Day 1–3 (Hackathon Scope & Data Pipeline)",
        details: "During a high-pressure 7-day hackathon, led initial scope definition to pinpoint the top regulatory friction points for microfinance institutions. Rapidly resolved critical data access and ingestion pipeline blockers by Day 3."
      },
      {
        phase: "Day 4–7 (Pivoting to Dynamic Rule Engine)",
        details: "Started with hardcoded regulatory checks to validate the concept. Mid-sprint, architecturally refactored the core evaluation engine into a configurable rules database so non-technical compliance officers could independently manage thresholds without engineering intervention."
      }
    ],
    outcome:
      "A hackathon demo, built in 7 days by a team of five.",
    role:
      "Project Manager & Backend Lead (Hackathon Team of 5). Wore two hats: As PM, led scope definition, daily standups, unblocking data pipelines, and coordinating frontend, QA, and design deliverables. As Backend Engineer, designed the core REST APIs, PostgreSQL schema, and the dynamic compliance rule engine.",
    learnings: [
      "Leading a mixed team to a working demo in 7 days",
      "Building a rule engine that compliance staff can change without new code",
      "Translating complex banking regulatory frameworks into clean data models and algorithmic checks"
    ],
    stack: [
      "Node.js",
      "Spring Boot",
      "React.js",
      "PostgreSQL",
      "REST APIs",
      "Dynamic Rule Engine",
      "Agile/Scrum",
      "Tailwind CSS"
    ],
    category: "AI & Automation",
    categories: ["AI & Automation", "Enterprise & Banking"],
    status: "Demo",
  },
  {
    slug: "fmcg-pos",
    title: "FMCG POS & Inventory Platform",
    tagline: "Offline-first point-of-sale and real-time inventory synchronization platform for wholesale and retail SMEs",
    problem:
      "Fast-moving consumer goods (FMCG) retailers and wholesalers often rely on disconnected, error-prone tools like paper notebooks, basic calculators, and standalone Excel sheets. Sales transactions are not linked to stock levels in real-time, resulting in severe stockouts, untracked shrinkage, and inaccurate financial reporting. Furthermore, frequent internet outages and unstable power grids mean cloud-only POS software completely paralyzes business operations the moment the network drops.",
    solution:
      "Built an offline-first point-of-sale and inventory management platform specifically engineered for low-connectivity retail environments. Native Flutter tablet applications allow store clerks to process high-speed checkouts seamlessly offline, while a Spring Boot backend reconciles local transactions with cloud databases immediately upon network restoration.",
    architectureBreakdown: [
      {
        label: "Offline-First Mobile Architecture (Flutter & Hive/SQLite)",
        details: "Designed native Flutter POS client applications optimized for high-speed tablet operation. Integrated local high-speed NoSQL caching (Hive) and structured relational storage (SQLite) so every product lookup, barcode scan, and sales transaction works without a network."
      },
      {
        label: "Core Backend & Sync Engine (Java & Spring Boot)",
        details: "Architected the central transactional backend using Spring Boot and PostgreSQL. Developed deterministic synchronization algorithms capable of receiving batched offline transactions, reconciling inventory deltas, and handling timestamp ordering conflicts without double-counting inventory or revenue."
      },
      {
        label: "Multi-Store Inventory & Reordering Intelligence",
        details: "Engineered multi-warehouse stock allocation tracking, automated re-order level triggers based on historical sales velocity, and detailed daily profit margins breakdown reports for store proprietors."
      },
      {
        label: "Resilient Network State Handling",
        details: "Built background sync workers with exponential backoff and delta-based payloads. Only modified records are transmitted over cellular networks, minimizing bandwidth consumption and data costs for retail shop owners."
      }
    ],
    evolution: [
      {
        phase: "Phase 1 (Core POS & Offline Storage Engine)",
        details: "Developed the foundational Flutter tablet application with local Hive database persistence, enabling instantaneous product search, cart assembly, and offline receipt generation for high-volume retail checkouts."
      },
      {
        phase: "Phase 2 (Cloud Reconciler & Conflict Resolution Architecture)",
        details: "Built the Spring Boot cloud synchronization gateway. It handles several offline tablets syncing at once, so stock levels stay accurate."
      },
      {
        phase: "Phase 3 (Analytics & Multi-Store Dashboard)",
        details: "Expanded the web-based managerial dashboard with real-time sales analytics, low-stock notifications, and staff performance metrics."
      }
    ],
    outcome:
      "Deployed to the customer in Q3 2026. It keeps selling when the network drops and syncs when it returns.",
    role:
      "Sole Full-Stack Engineer. Designed the Spring Boot backend microservices, built the native Flutter cross-platform tablet client, engineered the offline-to-cloud synchronization state machine, and managed cloud database infrastructure.",
    learnings: [
      "Solving complex distributed systems synchronization, idempotency, and conflict resolution in offline-first mobile apps",
      "Optimizing native mobile UX and database read/write speeds for fast-paced, high-volume retail checkout counters",
      "Designing resilient Spring Boot APIs tailored to handle intermittent, high-latency cellular network connections"
    ],
    stack: [
      "Spring Boot",
      "Flutter",
      "PostgreSQL",
      "Hive Cache",
      "SQLite",
      "REST APIs",
      "Offline Sync Engine",
      "Tailwind CSS"
    ],
    category: "Consumer & SaaS",
    categories: ["Consumer & SaaS"],
    status: "Live",
  },
  {
    slug: "rencash",
    title: "RenCash Digital Loan Platform",
    tagline: "End-to-end digital underwriting, credit evaluation, and loan disbursement workflow platform",
    problem:
      "Traditional micro-lending institutions face painfully slow, paper-driven loan origination workflows. Loan officers manually collect paper applications, verify borrower identities, calculate debt-to-income ratios across disjointed spreadsheets, and route physical folders for managerial approval. This manual pipeline takes days, introduces human calculation errors, lacks clear underwriting visibility, and creates frustrating delays for borrowers urgently needing capital.",
    solution:
      "Built a secure, automated web platform that digitizes the entire loan origination and underwriting lifecycle. Borrowers submit digital applications through a responsive web portal, while an automated backend underwriting engine evaluates credit heuristics, calculates risk scores, and routes applications through multi-stage approval gates before triggering automated disbursement tracking.",
    architectureBreakdown: [
      {
        label: "Automated Underwriting & Credit Evaluation Engine (Spring Boot)",
        details: "Engineered backend service modules in Spring Boot that ingest borrower financial data, execute automated credit rule checks (income verification, existing debt burden, risk scoring), and instantly classify applications into instant approval, manual underwriter review, or automated rejection tracks."
      },
      {
        label: "Multi-Stage Workflow & Approval State Machine",
        details: "Designed a deterministic state machine using PostgreSQL and Spring transactional boundaries to track every loan application from 'SUBMITTED' through 'UNDER_REVIEW', 'APPROVED', 'DISBURSED', and 'REPAID'. Ensured complete audit trails for every status change and officer sign-off."
      },
      {
        label: "Loan Officer & Borrower Dashboards (React)",
        details: "Developed intuitive React web dashboards for credit analysts and branch managers to inspect borrower verification documents, view automated credit score breakdowns, and approve disbursements with one click."
      },
      {
        label: "Strict Agile Delivery & Project Coordination",
        details: "Coordinated the cross-functional engineering delivery across backend developers, frontend UI engineers, QA testers, and product stakeholders using Agile/Scrum sprints."
      }
    ],
    evolution: [
      {
        phase: "Sprint 1–3 (Core Origination & Application Pipeline)",
        details: "Built the application intake portals and PostgreSQL schema, replacing physical application forms with secure, structured digital submissions."
      },
      {
        phase: "Sprint 4–6 (Underwriting Automation & Risk Scoring)",
        details: "Integrated the automated credit heuristics engine. Designed to cut manual underwriter review by filtering out high-risk applications automatically and presenting pre-calculated debt ratios to credit officers."
      },
      {
        phase: "Sprint 7+ (Disbursement Tracking & Production Hardening)",
        details: "Completed the end-to-end disbursement tracking workflows, automated email/SMS status notifications, and comprehensive audit logs."
      }
    ],
    outcome:
      "A platform built to shorten loan processing and give managers a clear view of the loan book.",
    role:
      "Co-Developer & Project Manager. Contributed directly to the Spring Boot REST API architecture, database design, and credit engine logic while leading sprint planning, backlog refinement, QA coordination, and stakeholder alignment across the entire project lifecycle.",
    learnings: [
      "Running Agile/Scrum sprints with a mixed team",
      "Balancing hands-on coding with project management",
      "Designing loan states from application to repayment"
    ],
    stack: [
      "Spring Boot",
      "PostgreSQL",
      "React.js",
      "REST APIs",
      "Workflow Engine",
      "Agile/Scrum",
      "Tailwind CSS",
      "JWT Auth"
    ],
    category: "Enterprise & Banking",
    categories: ["Enterprise & Banking"],
    status: "Built",
  },
  {
    slug: "inventory-management",
    title: "SME Real-Time Inventory & Stock Platform",
    tagline: "High-concurrency inventory tracking, automated reorder notifications, and multi-warehouse management",
    problem:
      "Small and medium retail businesses constantly lose revenue to unrecorded shrinkage, unexpected stockouts of high-demand items, and silent expiration of perishable inventory. Owners lack real-time visibility into what items are sitting on store shelves versus warehouse backups, and restocking decisions are driven entirely by guesswork rather than empirical sales data.",
    solution:
      "Designed and built a real-time inventory management web application tailored for multi-user retail operations. Tracks item quantities, batch numbers, and exact expiration dates across multiple storage locations, automatically alerting managers when stock levels breach customized reorder thresholds.",
    architectureBreakdown: [
      {
        label: "Transactional Stock Reconciliation Engine (Spring Boot)",
        details: "Built the core backend stock processing APIs with strict ACID compliance. Implemented optimistic locking and row-level database transactions in PostgreSQL to prevent double-deduction race conditions when multiple cashiers check out stock simultaneously."
      },
      {
        label: "Automated Expiration & Low-Stock Alert System",
        details: "Designed background scheduled tasks that continuously scan batch expiration dates and current inventory thresholds. Triggers instantaneous automated email notifications and dashboard badges when items approach expiration or hit critical reorder levels."
      },
      {
        label: "Hierarchical Role-Based Access Control (RBAC)",
        details: "Architected a multi-tiered security system in Spring Security allowing store owners to assign specific operational permissions. Store clerks can only adjust stock during verified checkouts or deliveries, while inventory auditors and owners retain full administrative oversight."
      },
      {
        label: "Interactive Operational Dashboard (React + Tailwind)",
        details: "Built a responsive, dark-mode enabled frontend dashboard with searchable product catalogs, instant CSV/Excel stock data export, and visual stock-level indicator bars."
      }
    ],
    evolution: [
      {
        phase: "V1 (Single-Store Stock Ledger)",
        details: "Launched the MVP allowing shop owners to input stock counts and track basic sales deductions via clean REST APIs and React tables."
      },
      {
        phase: "V2 (Multi-Location & Concurrency Hardening)",
        details: "Upgraded the database schema and backend APIs to support multi-warehouse transfers and optimistic locking—solving concurrency bugs where simultaneous stock adjustments previously collided."
      },
      {
        phase: "V3 (Automated Alerts & Expiration Intelligence)",
        details: "Added the automated batch expiration scanning and reorder threshold notification engine, designed to help merchants reduce spoilage and keep shelves stocked."
      }
    ],
    outcome:
      "Built for retail and wholesale businesses, to help them avoid stockouts on best-selling goods and waste less perishable stock.",
    role:
      "Sole Full-Stack Engineer. Architected and developed the Spring Boot backend, designed the relational PostgreSQL schema and concurrency locks, built the React frontend dashboard, and engineered the automated alert cron engine.",
    learnings: [
      "Enforcing strict database concurrency control, optimistic locking, and ACID compliance in multi-user inventory software",
      "Designing reliable notification architectures and background job schedulers for time-sensitive stock alerts",
      "Structuring intuitive, hierarchical Role-Based Access Control (RBAC) schemas for retail operational environments"
    ],
    stack: [
      "Spring Boot",
      "PostgreSQL",
      "React.js",
      "Tailwind CSS",
      "REST APIs",
      "Role-Based Access Control",
      "Automated Alerts",
      "ACID Transactions"
    ],
    category: "Consumer & SaaS",
    categories: ["Consumer & SaaS"],
    status: "Built",
  },
  {
    slug: "permit-ai",
    title: "PermitAI (Phase 1 Architecture)",
    tagline: "PropTech regulatory database and state machine platform for municipal permit workflow automation",
    problem:
      "Real estate developers and construction firms face crippling project delays when navigating fragmented municipal and government permit approval pipelines. Building applications must pass through dozens of disjointed regulatory bodies (environmental, structural, zoning, and fire safety), with zero centralized tracking or document verification transparency—turning permit acquisition into a multi-month bureaucratic black box.",
    solution:
      "Architected and developed Phase 1 of an advanced digital permit management and compliance verification platform. Centralizes regulatory documentation, verifies submission completeness via automated document pipelines, and orchestrates complex, multi-agency permit applications through a deterministic, auditable workflow state machine.",
    architectureBreakdown: [
      {
        label: "Multi-Agency State Machine Engine (Node.js & PostgreSQL)",
        details: "Designed a highly scalable, deterministic workflow state engine utilizing PostgreSQL JSONB schemas and state transition tables. Every permit application tracks precise approval stages across independent regulatory agencies, preventing out-of-order approvals or skipped compliance checks."
      },
      {
        label: "Document Verification & Compliance Pipeline",
        details: "Built modular document ingestion APIs that validate uploaded architectural drawings, land titles, and structural certifications against required regulatory checklists before applications can enter agency queue tracks."
      },
      {
        label: "Audit-Ready Regulatory Database Architecture",
        details: "Engineered immutable audit logging tables ensuring every agency review, comment, approval signature, or document rejection is permanently timestamped and traceable for legal and municipal compliance."
      },
      {
        label: "Developer & Agency Portal APIs (REST)",
        details: "Developed clean RESTful API contracts enabling both applicant-facing dashboards and agency-facing review portals to interact with the core workflow engine seamlessly."
      }
    ],
    evolution: [
      {
        phase: "Phase 1.0 (Core Database & State Machine Architecture)",
        details: "Designed and implemented the core relational schema, state transition engine, and API endpoints, as the base for multi-stage government approvals."
      },
      {
        phase: "Phase 1.5 (Document Pipeline & Audit Logging Validation)",
        details: "Completed the document validation gateway and immutable audit logging layers."
      },
      {
        phase: "Phase 2 Roadmap (AI Document Parsing & Live Agency Integration)",
        details: "Preparing architecture for Phase 2 validation, which will introduce automated OCR/LLM extraction of architectural drawing metadata and direct API hooks into municipal databases."
      }
    ],
    outcome:
      "Phase 1, the core backend and workflow engine, is built. Phase 2 is planned.",
    role:
      "Core Backend & Systems Architect. Designed the relational and JSONB database schema, built the Node.js/Express REST APIs, authored the state machine transition logic, and implemented document verification pipelines.",
    learnings: [
      "Architecting deterministic, complex state machines for long-running, multi-stakeholder government workflows",
      "Designing flexible data models capable of handling evolving municipal compliance and document verification rules",
      "Structuring immutable audit trails and secure document handling pipelines for regulatory software"
    ],
    stack: [
      "Node.js",
      "React.js",
      "PostgreSQL",
      "REST APIs",
      "State Machine Engine",
      "Document Pipeline",
      "Workflow Automation",
      "Tailwind CSS"
    ],
    category: "AI & Automation",
    categories: ["AI & Automation"],
    status: "In Progress",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

