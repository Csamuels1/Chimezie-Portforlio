import cpIceImage from '../assets/portfolio/cp-ice-marine.jpg'
import marketingImage from '../assets/portfolio/marketing-agents.png'
import retellCarImage from '../assets/portfolio/retell-car-rental.png'
import retellLeadImage from '../assets/portfolio/retell-lead.png'
import sdrImage from '../assets/portfolio/sdr-workflow.png'

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Learning', href: '#learning' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: '6+', count: 6, label: 'AI Systems Shipped' },
  { value: '93%', label: 'Less Post-Call Processing' },
  { value: 'Remote', label: 'Open to Roles' },
]

export const experiences = [
  {
    role: 'AI Automation Engineer',
    company: 'Multiskills Nigeria Limited',
    period: 'July 2024 - August 2026',
    location: 'Port Harcourt, Nigeria',
    type: 'Full-time',
    bullets: [
      'Worked with a team to build a six-agent AI platform in Python on the Odoo API, contributing to the Helpdesk, CRM, Sales, Accounting, and Projects agents under a central supervisor. It cut cross-module workflows from 3+ hours to under 3 minutes.',
      'Built a sales transcript pipeline with n8n, OpenAI, and the Slack API that extracts insights, scores leads, and drafts follow-up emails, reducing processing from 45 minutes to under 3 minutes per transcript.',
      'Built a lead qualification pipeline combining GPT-4 scoring, company research, and conditional CRM routing, reducing lead response time by over 70%.',
      'Deployed a Retell AI and n8n voice agent for a car rental business, with live availability checks, booking creation, and escalation to a human.',
      'Created a reusable agent SOP framework of system messages, guardrails, and decision rules, reducing new agent setup time by over 80%.',
      'Built a supervisor-worker marketing system that drafts, reviews, quality-checks, and delivers content for LinkedIn, email, and brand channels.',
      'Built an internal monitoring layer in n8n and Airtable that tracks error rates, execution times, and failure points across active workflows.',
      'Built Power Automate workflows that assign follow-up tasks and remind customers before their Microsoft subscriptions expire.',
    ],
    tech: ['n8n', 'OpenAI API', 'Python', 'Odoo', 'Retell AI', 'PostgreSQL', 'Supabase', 'REST APIs', 'WhatsApp API', 'LangChain', 'Power Automate', 'Airtable'],
  },
  {
    role: 'DevOps Intern',
    company: 'Snapi Labs',
    period: 'May 2024 - July 2024',
    type: 'Internship',
    bullets: [
      'Configured and maintained GitHub Actions pipelines for automated build, test, and deployment of internal projects.',
      'Containerised development environments with Docker to remove setup inconsistencies across the engineering team.',
      'Monitored AWS infrastructure for utilisation and uptime, and documented incidents for post-mortems and root cause analysis.',
    ],
    tech: ['GitHub Actions', 'Docker', 'AWS', 'CI/CD'],
  },
]

export const projectFilters = ['All', 'Multi-Agent', 'Voice AI', 'LLM Engineering', 'Automation', 'Web Development']

export const projects = [
  {
    id: 'odoo',
    title: 'Odoo Multi-Agent ERP System',
    eyebrow: 'Flagship System · Team project',
    category: ['Multi-Agent', 'LLM Engineering'],
    status: 'In Production',
    description: 'A team-built platform of six AI agents that work across Odoo modules, with a central supervisor coordinating cross-module workflows for non-technical business users.',
    tech: ['Python', 'FastAPI', 'Pydantic AI', 'Odoo API', 'Supabase Postgres', 'HTMX'],
    featured: true,
    capabilities: ['Helpdesk & CRM agents', 'Sales & accounting agents', 'Projects agent', 'Natural-language control'],
    caseStudy: {
      problem: 'Work that crossed helpdesk, CRM, sales, accounting, and projects took staff 3+ hours of manual steps and hand-offs.',
      approach: 'Six specialist agents sit under a central supervisor. Each request becomes a defined intent, and an LLM-as-judge gate checks the work. Every customer\'s data is isolated with row-level security.',
      contributions: [
        'Added CRM capabilities for lead history summaries, recent activity owners, and salesperson lookups that support helpdesk routing.',
        'Added sales pricelist and discount lookups, accounting payment-state reads across agents, and active customer task lookups.',
        'Built agent infrastructure: per-agent judge prompts, per-agent executor hooks, and caching of live Odoo fields.',
        'Built customer dashboard features, including tenant portal logins, self-serve onboarding, and multi-tenant routing.',
        'Wrote automated tests, the SOC 2 and GDPR readiness baseline, and the design proposal for reversing agent actions.',
      ],
      result: 'Cross-module workflows went from 3+ hours to under 3 minutes.',
    },
  },
  {
    id: 'voice',
    title: 'Conversational AI Voice Agents',
    eyebrow: 'Voice AI · Retell AI · n8n',
    category: ['Voice AI', 'LLM Engineering'],
    status: 'Deployed',
    description: 'Voice agents for car rental and real estate. The car rental agent handles intent recognition, live availability checks, booking creation, and escalation to a human.',
    tech: ['Retell AI', 'n8n', 'REST API', 'Intent Recognition'],
    images: [
      { src: retellCarImage, label: 'Car rental flow', alt: 'Retell AI conversation flow for a car rental voice agent' },
      { src: retellLeadImage, label: 'Lead qualification', alt: 'Retell AI outbound real estate lead qualification flow' },
    ],
    caseStudy: {
      problem: 'A car rental business handled every customer call manually.',
      approach: 'A multi-node Retell AI flow detects what the caller wants and switches context when the conversation changes. It calls live APIs through n8n to check availability and create bookings.',
      contributions: ['Designed the conversation flow and its logic-split nodes.', 'Connected the availability, booking, and email actions.', 'Set up the transfer to a human for complex calls.'],
      result: 'Replaced a fully manual call-handling process.',
    },
  },
  {
    id: 'sdr',
    title: 'SDR Transcript Automation System',
    eyebrow: 'LLM Engineering · Automation',
    category: ['LLM Engineering', 'Automation'],
    status: 'Deployed',
    description: 'Turns sales call transcripts into insights, lead scores, and personalised follow-up emails, reducing processing time from 45 minutes to under 3 minutes. The workflow shown handles content: social posts, blog drafts, images, and delivery.',
    tech: ['n8n', 'OpenAI API', 'Slack API', 'CRM Integration'],
    image: { src: sdrImage, alt: 'n8n workflow that creates Facebook, LinkedIn, and blog content, generates images, then packages and delivers the result' },
    caseStudy: {
      problem: 'Each sales call needed about 45 minutes of manual work to pull out insights, score the lead, and write a follow-up.',
      approach: 'An n8n pipeline passes each transcript through OpenAI steps for insight extraction, lead scoring, and email drafting, with Slack connected for the team.',
      contributions: ['Built the pipeline from transcript to drafted follow-up.', 'Built the content workflow shown in the screenshot.'],
      result: 'Under 3 minutes per transcript, a 93% reduction.',
    },
  },
  {
    id: 'lead',
    title: 'AI Lead Qualification Pipeline',
    eyebrow: 'Automation · LLM Engineering',
    category: ['Automation', 'LLM Engineering'],
    status: 'Deployed',
    description: 'A webhook-triggered system that enriches, researches, and scores each lead, sending high-value leads straight to sales and the rest into nurture sequences.',
    tech: ['n8n', 'GPT-4', 'Webhooks', 'PostgreSQL', 'CRM'],
    caseStudy: {
      problem: 'Leads needed research and scoring before anyone could respond, which slowed down the first reply.',
      approach: 'A webhook starts data enrichment and company research. GPT-4 scores the lead, then conditional rules choose the CRM route.',
      contributions: ['Built the enrichment, scoring, and routing workflow.', 'Connected meeting scheduling, call creation, and database sync.'],
      result: 'Lead response time fell by over 70%.',
    },
  },
  {
    id: 'marketing',
    title: 'Marketing Multi-Agent System',
    eyebrow: 'Multi-Agent · Automation',
    category: ['Multi-Agent', 'Automation'],
    status: 'Built at Multiskills',
    description: 'A supervisor-worker pipeline that drafts, reviews, quality-checks, and delivers content for LinkedIn, email, and brand channels.',
    tech: ['n8n', 'LLMs', 'Multi-Agent Design'],
    image: { src: marketingImage, alt: 'n8n director workflow with supervisor and worker agents for marketing' },
    caseStudy: {
      problem: 'Routine marketing content went through a manual review cycle before it could be published.',
      approach: 'A supervisor agent assigns work to specialist agents, which draft, review, and package the content for delivery.',
      contributions: ['Built the supervisor-worker structure and agent instructions.', 'Built the review, packaging, and delivery steps.'],
      result: 'Removed the manual review cycle from routine content.',
    },
  },
  {
    id: 'cp-ice',
    title: 'CP Ice Marine Website',
    eyebrow: 'Web Development · Marine',
    category: ['Web Development'],
    status: 'Live',
    description: 'A corporate website for an offshore logistics, marine infrastructure, and industrial contracting company in Port Harcourt.',
    tech: ['Vite', 'JavaScript', 'GSAP', 'Netlify Forms', 'Vitest'],
    image: { src: cpIceImage, alt: 'Home page of the CP Ice Marine website' },
    links: [{ label: 'Visit site', href: 'https://cp-ice-marine-limited.netlify.app/' }],
  },
]

export const skillGroups = [
  { title: 'Agent & Automation Engineering', skills: ['n8n', 'Multi-Agent Design', 'Supervisor-Worker Architecture', 'Workflow Automation', 'Webhook Systems', 'Event-Driven Flows', 'Power Automate', 'Monitoring & Error Handling'] },
  { title: 'LLM & Voice Engineering', skills: ['Prompt Engineering', 'System Message Design', 'Hallucination Control', 'Agent Guardrails', 'Function Calling', 'RAG Systems', 'LangChain', 'LangGraph', 'Conversation Flow Design'] },
  { title: 'Programming', skills: ['Python', 'JavaScript', 'JSON', 'SQL'] },
  { title: 'Platforms & Infrastructure', skills: ['OpenAI API', 'Retell AI', 'ElevenLabs', 'Odoo', 'PostgreSQL', 'Supabase', 'Pinecone', 'Airtable', 'Git & GitHub', 'GitHub Actions', 'Docker', 'CI/CD'] },
  { title: 'Business Tools', skills: ['Notion', 'Google Workspace', 'Slack', 'Telegram API', 'WhatsApp API', 'CRM Integration'] },
]

export const mastering = ['Machine Learning', 'Deep Learning', 'NLP', 'Transformers', 'MLOps', 'Cloud Deployment · AWS/GCP']

export const learning = [
  { number: '01', title: 'Complete ML / DL / NLP / MLOps Bootcamp', meta: 'Krish Naik · Udemy', status: 'Active · Started August 2025', progress: 35 },
  { number: '02', title: 'LangChain & AI Agents', meta: 'Advanced agent orchestration', status: 'Current roadmap' },
  { number: '03', title: 'MLOps: Docker, MLflow & CI/CD', meta: 'Production ML infrastructure', status: 'Current roadmap' },
]
