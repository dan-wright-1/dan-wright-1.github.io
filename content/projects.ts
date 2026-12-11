// The "Selected work" grid and the /work/<slug>/ pages are both built from this list.
// Order here is the order on the home page (most important first).
//
// `repo` is optional: set it only for public GitHub repos. It adds the GitHub and
// "full README" links and keeps that repo out of the "More from GitHub" list.

export type Step = { title: string; detail: string };

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  /** Card back + page intro. */
  blurb: string;
  stack: string[];
  stat: { value: string; label: string };
  bg: string;
  fg: string;
  repo?: string;
  live?: string;
  /** Text for the call-to-action button on the project page, e.g. "Try the live agent". */
  liveLabel?: string;
  /** Small print next to that button. */
  liveNote?: string;
  /** Shown as a badge, e.g. "In progress". */
  status?: string;
  /** Short status tag on the front of the home card, for work that isn't built yet. */
  cardTag?: string;
  /** True while the write-up is still placeholder copy. */
  placeholder?: boolean;

  // ---- detail page ----
  tagline: string;
  facts: { label: string; value: string }[];
  metrics: { value: string; label: string }[];
  problem: string[];
  /** Heading above the diagram; defaults to "Architecture". */
  architectureTitle?: string;
  flowTitle: string;
  flow: Step[];
  highlights: Step[];
  comparison?: { caption: string; headers: [string, string, string]; rows: [string, string, string][] };
  scenarios?: { name: string; answer: string; why: string }[];
  next?: string[];
  related?: { label: string; href: string }[];
  /** A hand-made diagram in public/ (Lucid diagrams go in content/diagrams.json instead). */
  figure?: { src: string; alt: string; caption: string; width: number; height: number };
};

export const projects: Project[] = [
  // Audited against the NorthStar-Platform repo on 2026-12-10. On Snowflake, only the
  // resource monitor (snowflake/probes/01) exists and is tested; the rest is snowflake/PLAN.md.
  // Keep Snowflake copy in the future tense until the repo shows the piece working.
  {
    slug: "snowflake-ify",
    title: "NorthStar AI Platform on Snowflake",
    kicker: "Cloud architecture",
    status: "AWS built · Snowflake planned",
    cardTag: "Snowflake planned",
    blurb:
      "A retail AI platform I built on AWS (Terraform, Glue, Feature Store, an XGBoost churn model and a policy-bound agent), and my plan to rebuild it natively on Snowflake and compare the two on the same outcomes.",
    stack: ["AWS", "Terraform", "Glue", "SageMaker", "MLflow", "Bedrock"],
    stat: { value: "2 stacks", label: "one built on AWS, one planned on Snowflake, held to the same outcomes" },
    bg: "#2b3cff",
    fg: "#ffffff",
    repo: "NorthStar-Platform",
    tagline:
      "NorthStar, a fictional retailer, needed to bring their business tech into its competitive era: **a churn prediction model** that gives marketing **a weekly list of customers likely to leave** and a customer service agent supported by RAG that **strictly enforces refund and credit policy**. The class had us build it on AWS, and I’m **planning a rebuild on Snowflake** to showcase the easier, managed platform version.",
    facts: [
      { label: "Context", value: "CS 401R, BYU (AWS build) + independent Snowflake plan" },
      { label: "Role", value: "Sole builder on AWS: infrastructure, data, models, agent, evaluation" },
      { label: "Built on AWS", value: "Data pipeline, churn model, agent and a test deployment" },
      { label: "Built on Snowflake", value: "A tested spending guardrail. Everything else is designed, not built" },
    ],
    metrics: [
      { value: "$128.5M", label: "is lost to customers leaving every year at NorthStar: the problem this platform targets" },
      { value: "22% → 74%", label: "of the customers marketing would contact are actually about to leave: picking at random vs using the model’s list (AWS build, tested on 3,000 customers it had never seen)" },
      { value: "1 in 3", label: "of all the customers about to leave made the model’s short list in that same test, and the list covers just 10% of customers" },
    ],
    problem: [
      "NorthStar is a fictional retailer whose point-of-sale, e-commerce, CRM and loyalty data already land in a Snowflake warehouse every night. The course set that aside and had us build the AI platform on AWS: a governed data lake, customer features, a churn model to tell marketing who is about to leave, and a customer-service agent that has to follow refund and credit policy.",
      "For a real NorthStar, that design would mean copying every customer record out of Snowflake into S3, then keeping a second pipeline, a second set of permissions and the eleven AWS services I had to configure in sync. That is a lot to run, secure and pay for, just to reach data that was already in one place.",
      "For a company that already runs Snowflake, the realistic choice is to build where the data lives: one copy of the data, one set of access rules, no network layer to design, and skills the team already has. Snowflake itself runs on AWS, so the real decision is AWS services wired together by hand versus Snowflake’s managed ones. My plan is to test that with working code, aiming to match the AWS version’s business results rather than copy its architecture.",
    ],
    architectureTitle: "The planned Snowflake architecture",
    flowTitle: "What I built on AWS",
    flow: [
      { title: "Infrastructure as code", detail: "Terraform modules for VPC, S3, IAM, SageMaker, Glue and Feature Store, with remote state and a LocalStack environment for testing without a bill." },
      { title: "Governed storage", detail: "S3 zones for raw, processed and features, with lifecycle rules per prefix and least-privilege roles for data engineering, ML and monitoring." },
      { title: "Glue ETL", detail: "A crawler catalogs about 163k raw transactions. One job cleans, casts, imputes and deduplicates them; a second builds 11 RFM features per customer." },
      { title: "Feature Store", detail: "One row per customer (16 feature definitions) with an online and an offline store. Labels come only from a 90-day window after the cutoff, so nothing leaks." },
      { title: "Churn model", detail: "XGBoost trained from the Feature Store, tracked in MLflow, compared against logistic regression and an MLP, and registered as pending manual approval." },
      { title: "Policy-bound agent", detail: "A customer-service agent on Bedrock AgentCore. Its return tool refuses final-sale and out-of-window items, and a Cedar policy engine blocks any single credit over $50." },
    ],
    comparison: {
      caption: "Built on AWS vs planned on Snowflake",
      headers: ["", "AWS (what I built)", "Snowflake (what’s planned)"],
      rows: [
        ["Shape", "Separate services (S3, Glue, IAM, VPC, SageMaker) wired together", "One platform, with databases, warehouses, roles, tasks and models to be created inside it"],
        ["Security boundary", "Network topology (VPC, subnets, security groups) plus IAM JSON", "Identity and role grants; there would be no network layer to design"],
        ["Data movement", "Raw files loaded into S3; a real NorthStar would copy its warehouse there and keep a second pipeline running", "None planned: the case assumes the data already lives in Snowflake"],
        ["Governance", "IAM and CloudWatch; column masking would need Lake Formation", "Grants, masking policies and data quality checks in one place; scheduled checks need a paid account"],
        ["Credit cap on the agent", "Cedar checks each call on its own, so two $40 credits both pass", "A procedure would check the running total in a ledger and write in the same transaction, closing that gap"],
        ["Weekly churn list", "Not built. I deployed a live endpoint instead, then concluded a weekly batch job fits better", "A scheduled task would write a table marketing can already read"],
        ["Model approval", "Registry has a built-in pending-approval state", "Weak spot: would need an approver-only alias, still to be tested"],
        ["Spending cap", "Budgets alert but don’t stop anything on their own", "Built and tested: the cap shut compute off and blocked a restart, about 15 minutes late"],
        ["Billing", "Per service: instance-hours, DPU-hours, GB-months, tokens", "Credits: compute is billed per second while it runs"],
      ],
    },
    scenarios: [
      { name: "NorthStar as written", answer: "Build on Snowflake", why: "My working answer until the rebuild tests it: no data copying, one governance model, and the team already runs it." },
      { name: "Greenfield", answer: "Depends on the workload", why: "Snowflake for SQL-first, tabular ML with low ops; AWS for custom models and real-time systems." },
      { name: "AWS-mature org", answer: "Stay on AWS", why: "Switching costs land first and benefits later; a shared Iceberg layer may beat a full move." },
    ],
    highlights: [
      { title: "Outcome parity, not feature parity", detail: "The plan holds the Snowflake rebuild to tests set by the AWS results: roles can’t read data they shouldn’t, the features for all 9,999 customers come out identical, and the model scores within an agreed tolerance." },
      { title: "Honest evaluation", detail: "On the AWS model: paired bootstrap confidence intervals, a per-tier breakdown that names the weakest segment, and a note where a tier is too small to conclude anything." },
      { title: "Leakage-free features", detail: "A fixed cutoff date separates the observation window from the outcome window, so the model never sees the future it predicts." },
      { title: "Cost discipline", detail: "Teardown scripts remove what Terraform can't see (such as a SageMaker file system that keeps billing), and a scanner checks the whole git history for committed credentials." },
    ],
    next: [
      "Build the foundation on Snowflake: raw data, cleaning, roles and customer features, checked against the AWS output.",
      "Retrain the churn model there and schedule the weekly list for marketing.",
      "Build the service agent on Cortex, with the credit cap enforced on the running total.",
      "Add metered cost at NorthStar scale to the comparison.",
      "Write the recommendation to NorthStar's CDO and CFO.",
    ],
  },
  {
    slug: "agentbuild",
    title: "My Agentic WebApp",
    kicker: "Applied AI",
    blurb:
      "A streaming chat agent with a calculator, web search, RAG over a local knowledge base, and Wikipedia. The UI shows which tools answered each question.",
    stack: ["TypeScript", "Next.js", "LangGraph", "Claude", "Vitest"],
    stat: { value: "4 tools", label: "with conversation memory and structured logging" },
    bg: "#2f6b3a",
    fg: "#ffffff",
    repo: "AgentBuild",
    live: "https://agent-build-phi.vercel.app",
    liveLabel: "Try the live agent",
    liveNote: "Runs on Vercel and is rate-limited. Web search is off in the demo; the other three tools are live.",
    tagline:
      "**A public AI assistant you can try right now**. It decides for itself when to calculate, search a knowledge base or look something up, and **labels which tool produced each answer**, so a user can tell a checked fact from a guess. It is deployed with **guardrails that cap what any one visitor can cost**.",
    facts: [
      { label: "Context", value: "Individual project, BYU (multi-tool agent assignment)" },
      { label: "Role", value: "Sole developer: PRD, architecture, build, tests" },
      { label: "Model", value: "Claude Sonnet 4.6 through LangChain.js" },
    ],
    metrics: [
      { value: "4", label: "tools the agent can choose between" },
      { value: "20", label: "Vitest tests across the tools and search" },
      { value: "SSE", label: "tokens stream to the UI as they are generated" },
    ],
    problem: [
      "A plain chatbot answers everything from memory, including arithmetic it gets wrong and facts that have changed. The goal was an agent that picks the right tool for each part of a question, cites where an answer came from, and leaves a log that makes its choices easy to debug.",
    ],
    flowTitle: "How a question is answered",
    flow: [
      { title: "Chat UI", detail: "React sends the message and the conversation history to a Next.js API route." },
      { title: "ReAct loop", detail: "A LangGraph agent reasons, picks a tool, observes the result and repeats until it can answer." },
      { title: "Tools", detail: "Calculator (mathjs), web search (Tavily), RAG over local documents with source filenames, and Wikipedia summaries. Each tool validates its input with Zod." },
      { title: "Stream back", detail: "The route pipes the agent's output as server-sent events; the UI appends tokens live and adds a badge for each tool used." },
      { title: "Log", detail: "Every tool call writes a JSON line with the tool name, arguments, result and duration." },
    ],
    highlights: [
      { title: "Tool badges", detail: "Each answer shows which tools produced it, so a user can tell a looked-up fact from a model guess." },
      { title: "Conversation memory", detail: "The client owns the history and sends it each turn, so follow-ups work without server-side session state." },
      { title: "Source attribution", detail: "Knowledge-base answers return the matching passages, ranked with BM25 keyword search, along with the files they came from." },
      { title: "Docs first", detail: "A PRD, roadmap, architecture document and plan were written before the code and kept current in the repo." },
    ],
  },
  {
    slug: "adventureworks-pipeline",
    title: "AdventureWorks: A Real-Time Sales Data Pipeline",
    kicker: "Data engineering",
    blurb:
      "Moves live orders and support chats from PostgreSQL and MongoDB into Snowflake in about a minute, then models them in dbt for a daily sales report.",
    stack: ["Python", "Docker", "PostgreSQL", "MongoDB", "Snowflake", "dbt"],
    stat: { value: "10s", label: "source polling, incremental and restart-safe" },
    bg: "#ff4d1c",
    fg: "#15120f",
    repo: "adventureworks-realtime-pipeline",
    figure: {
      src: "/images/adventureworks-pipeline.svg",
      caption: "Where each order and chat log goes, from the source databases to the dashboard",
      width: 1240,
      height: 560,
      alt: "Pipeline diagram. In Docker Compose, a data generator writes 50 orders every 10 seconds to PostgreSQL and chat logs to MongoDB. A Python processor polls both every 10 seconds, reads rows newer than each source's watermark, and uploads CSV or JSON batches to three Snowflake stages. One Snowflake task checks every minute and, only when new files have arrived, copies them into raw tables and clears them from the stages. dbt nests each order's line items, keeps the latest version of each order, adds the shipping method, cleans chat logs, and feeds a 30-day sales by territory dashboard model.",
    },
    tagline:
      "A **real-time pipeline** that moves a retailer’s new orders and customer-support chats from its operational databases into the data warehouse **within about a minute**, so analysts see today’s sales instead of last year’s. It **loads only when new data arrives**, so quiet periods use no warehouse credits.",
    facts: [
      { label: "Context", value: "IS 566: Data Engineering, BYU (final project), since rebuilt on a new Snowflake account" },
      { label: "Role", value: "Sole developer" },
      { label: "Run it", value: "One docker compose up, plus a Snowflake account" },
    ],
    metrics: [
      { value: "58s", label: "median time from a new order to Snowflake, in a five-minute test" },
      { value: "1,550", label: "orders in that test, all loaded with none missing or duplicated" },
      { value: "0", label: "warehouse runs when no new data has arrived" },
    ],
    problem: [
      "The fictional retailer Adventure Works had historical orders in Snowflake as nested JSON, while new orders were landing in PostgreSQL and customer-support chats in MongoDB. Analysts could only see the historical data.",
      "The pipeline had to bring new activity in continuously and reshape it to match the historical format, so one set of models could serve both.",
      "The course’s historical database has since been retired. I rebuilt the project to run on live data alone, with key-pair sign-in, a role limited to its own data, and loading that costs nothing when idle. The models that merge in the historical orders are still in the repo, switched off.",
    ],
    flowTitle: "Pipeline",
    flow: [
      { title: "Extract", detail: "A Dockerized Python service polls PostgreSQL and MongoDB every 10 seconds and pulls only rows added or changed since its last run." },
      { title: "Stage", detail: "Each batch is written to CSV or JSON and uploaded to a Snowflake stage." },
      { title: "Load", detail: "One Snowflake task checks every minute. Only when new files have arrived does it wake the warehouse, copy them into raw tables and clear them from the stage." },
      { title: "Transform", detail: "dbt keeps the latest version of each order and chat, nests each order's line items in the historical format, and tests the results." },
      { title: "Report", detail: "A dashboard table shows daily orders and sales by territory for the last 30 days." },
    ],
    highlights: [
      { title: "Restart-safe extraction", detail: "Each source records its last exported row in a metadata table, so a restart never re-sends old data." },
      { title: "Matching the old shape", detail: "ARRAY_AGG(OBJECT_CONSTRUCT(...)) rebuilds new orders into the nested structure the historical data uses." },
      { title: "Semi-structured data", detail: "Chat logs land as raw VARIANT JSON and are parsed and standardized in dbt." },
      { title: "Tested layers", detail: "Sources feed base, staging and report models, with data tests for unique keys, missing values and valid categories." },
    ],
  },
  {
    slug: "canvas-to-tasks",
    title: "Automating My College Tasks Lists",
    kicker: "Automation",
    blurb:
      "A self-hosted n8n workflow that runs every morning, pulls every Canvas assignment, and creates one Google Task per assignment in a list per course, without ever duplicating.",
    stack: ["n8n", "Docker", "Canvas API", "Google Tasks API", "Google Sheets API", "JavaScript"],
    stat: { value: "18 nodes", label: "daily sync with a verified Sheets side-branch" },
    bg: "#15120f",
    fg: "#f6f2e8",
    tagline:
      "A personal automation that **copies every new class assignment from Canvas into Google Tasks** each morning, sorted into a list per course, so **no due date slips past me** and nothing gets typed twice. I designed it as a product mock-up first, then built it, and it **runs every morning** on my own machine.",
    facts: [
      { label: "Context", value: "Personal tool, runs daily" },
      { label: "Role", value: "Designer and builder" },
      { label: "Runs on", value: "n8n in Docker on my own machine; no cloud service" },
    ],
    metrics: [
      { value: "28", label: "tasks created on the first run" },
      { value: "10am", label: "every day, plus on demand" },
      { value: "25", label: "gotchas found and documented in the handoff notes" },
    ],
    problem: [
      "Canvas lists assignments per course, while I plan my week in Google Tasks. Copying them by hand meant missed due dates and duplicate entries. The design mock-up set out the value claim; the workflow is the working version.",
    ],
    flowTitle: "Workflow",
    flow: [
      { title: "Trigger", detail: "A daily 10am schedule or a manual run." },
      { title: "Canvas", detail: "List current-term courses, then every assignment in each one, paginated." },
      { title: "Normalize", detail: "Drop submitted, undated and participation items and anything outside the date window; build an all-day task with points, type, link and description." },
      { title: "Resolve lists", detail: "Match each course to its Google Tasks list. If one is missing, stop and name it rather than guess." },
      { title: "Dedupe and create", detail: "A hidden marker in each task's notes identifies its assignment, so re-runs only create what is new." },
      { title: "Planner sheet", detail: "A parallel branch upserts every assignment into a Google Sheet, re-reads it to confirm each row landed, and fails the run if one didn't." },
    ],
    highlights: [
      { title: "Idempotent by design", detail: "Dedup lives in the data (a marker in the notes), not in n8n state, so any run can be repeated safely." },
      { title: "Fails loudly", detail: "Missing lists, a changed sheet header or a dropped row all stop the run with a message that says what to fix." },
      { title: "Plain HTTP over built-in nodes", detail: "The built-in Sheets node silently dropped new rows, so the branch uses direct API calls with a write check." },
      { title: "Shared columns", detail: "The workflow owns six sheet columns; the planning columns next to them are never written, so estimates survive every rerun." },
    ],
    next: ["Move a task when its Canvas due date changes (v1 creates only)."],
    related: [
      { label: "Design mock-up (live)", href: "https://dan-wright-1.github.io/canvas-to-tasks/" },
      { label: "Mock-up write-up on GitHub", href: "https://github.com/dan-wright-1/canvas-to-tasks" },
    ],
  },
];

export const projectRepos = new Set(projects.flatMap((p) => (p.repo ? [p.repo] : [])));

// Repos that never appear on the home page.
export const hidden = new Set(["cs401r-dwrigh63", "dan-wright-1.github.io", "canvas-to-tasks"]);
