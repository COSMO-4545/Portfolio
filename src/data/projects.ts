export const PROJECT_CATEGORIES = [
  "All",
  "Java & Backend",
  "AI Automation",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface WorkflowNode {
  id: string;
  step: string;
  label: string;
  detail: string;
  active?: boolean;
}

export interface BaseProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  tags: string[];
  githubUrl: string;
}

export interface JavaExpenseProject extends BaseProject {
  id: "java-expense-tracker";
  port: string;
  cliPreview: string;
  summaryJsonPreview: string;
}

export interface N8nAutomationProject extends BaseProject {
  id: "n8n-ai-automation-hub";
  nodeFlow: WorkflowNode[];
  dockerSpecs: { label: string; value: string }[];
}

export type Project = JavaExpenseProject | N8nAutomationProject;

export const PROJECTS: Project[] = [
  {
    id: "java-expense-tracker",
    title: "Java Expense & Budget Tracker",
    category: "Java & Backend",
    description:
      "Java 17 CLI & built-in HTTP server Expense Tracker (INR/Rs.) featuring HashMap categorization, PriorityQueue top-expense tracking, and file persistence.",
    tags: ["Java 17", "HTTP Server", "HashMap", "PriorityQueue", "File I/O"],
    githubUrl: "https://github.com/COSMO-4545/Java-Expense-Tracker",
    port: ":8080",
    cliPreview: `$ java -jar expense-tracker.jar
[server] Listening on http://localhost:8080
[store]  Loaded 14 entries from expenses.csv

> summary
Total Spent    : Rs. 12,450.00
Monthly Budget : Rs. 18,000.00  (69.2% used)

Categories (HashMap)
  Food         : Rs. 4,120.00
  Hostel/Rent  : Rs. 5,000.00
  Transport    : Rs. 1,480.00
  Books/Lab    : Rs. 1,850.00

Top 3 Expenses (PriorityQueue)
  1. Rs. 5,000.00  Hostel/Rent   — Mess & room fee
  2. Rs. 1,200.00  Books/Lab     — Algorithms textbook
  3. Rs.   890.00  Food          — Weekly groceries`,
    summaryJsonPreview: `// GET http://localhost:8080/summary  ->  200 OK
{
  "currency": "INR",
  "symbol": "Rs.",
  "totalSpent": 12450.00,
  "monthlyBudget": 18000.00,
  "remaining": 5550.00,
  "byCategory": {
    "Food": 4120.00,
    "Hostel/Rent": 5000.00,
    "Transport": 1480.00,
    "Books/Lab": 1850.00
  },
  "topExpenses": [
    { "amount": 5000.00, "category": "Hostel/Rent", "note": "Mess & room fee" },
    { "amount": 1200.00, "category": "Books/Lab", "note": "Algorithms textbook" },
    { "amount": 890.00, "category": "Food", "note": "Weekly groceries" }
  ],
  "persistence": "expenses.csv"
}`,
  },
  {
    id: "n8n-ai-automation-hub",
    title: "Self-Hosted n8n AI Automation Hub",
    category: "AI Automation",
    description:
      "Automated multi-step AI and API workflows deployed locally using Docker and self-hosted n8n.",
    tags: ["Docker", "Self-Hosted n8n", "REST APIs", "AI Workflows"],
    githubUrl: "https://github.com/COSMO-4545",
    nodeFlow: [
      {
        id: "trigger",
        step: "01",
        label: "Trigger",
        detail: "Webhook / Cron event",
        active: true,
      },
      {
        id: "llm",
        step: "02",
        label: "LLM",
        detail: "Prompt chain & structured parse",
      },
      {
        id: "webhook",
        step: "03",
        label: "Webhook / API",
        detail: "Dispatch payload & log status",
      },
    ],
    dockerSpecs: [
      { label: "CMD", value: "docker compose up -d" },
      { label: "IMAGE", value: "n8nio/n8n:latest" },
      { label: "RUNTIME", value: "Local · persistent volume" },
    ],
  },
];
