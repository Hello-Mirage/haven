export type DomainId =
  | 'engineering'
  | 'legal'
  | 'security'
  | 'ai-safety'
  | 'compliance'
  | 'design'
  | 'finance'
  | 'operations'

export type NavRoute = 'home' | 'blocks' | 'bench' | 'enterprise' | 'apply'

export interface DomainMeta {
  id: DomainId
  label: string
  shortLabel: string
  code: string
  color: string
  bgTint: string
  description: string
  avgHourlyUsd: number
  benchCount: number
  blockMonthlyUnitUsd: number
  roles: string[]
}

export interface InterviewHighlight {
  question: string
  answerSummary: string
  score: number
}

export interface Specialist {
  id: string
  name: string
  role: string
  domain: DomainId
  location: string
  timezone: string
  yearsExp: number
  resumeScore: number
  interviewScore: number
  overallScore: number
  hourlyRate: number
  monthlyRate: number
  status: 'benched' | 'black-block' | 'reserved'
  skills: string[]
  summary: string
  verifiedSignals: string[]
  interviewHighlights: InterviewHighlight[]
  languages: string[]
  personalInterviewReady: boolean
}

export interface BlackBlockPreset {
  id: string
  name: string
  size: number
  tagline: string
  idealFor: string
  allocation: Record<DomainId, number>
}

export interface EnterprisePreset {
  id: string
  name: string
  description: string
  counts: Partial<Record<DomainId, number>>
  personalRevetting: boolean
}

export const DOMAINS: DomainMeta[] = [
  {
    id: 'engineering',
    label: 'Software & Systems Engineering',
    shortLabel: 'Engineering',
    code: 'ENG',
    color: '#C8FF3E',
    bgTint: 'rgba(200, 255, 62, 0.12)',
    description: 'Full-stack, distributed systems, infra, ML ops, and rapid shipping.',
    avgHourlyUsd: 95,
    benchCount: 1420,
    blockMonthlyUnitUsd: 390,
    roles: ['Senior Systems Engineer', 'Full-Stack Lead', 'ML Infra Engineer', 'Cloud Architect'],
  },
  {
    id: 'legal',
    label: 'Legal & IP Counsel',
    shortLabel: 'Legal',
    code: 'LGL',
    color: '#60A5FA',
    bgTint: 'rgba(96, 165, 250, 0.12)',
    description: 'Contracts, SaaS ToS, privacy law, IP filings, and AI licensing.',
    avgHourlyUsd: 135,
    benchCount: 384,
    blockMonthlyUnitUsd: 460,
    roles: ['Tech & IP Attorney', 'Privacy Counsel (GDPR/CCPA)', 'Commercial Contracts Lead'],
  },
  {
    id: 'security',
    label: 'Security & AppSec',
    shortLabel: 'Security',
    code: 'SEC',
    color: '#FF5C5C',
    bgTint: 'rgba(255, 92, 92, 0.12)',
    description: 'Penetration testing, threat modeling, cloud hardening, and incident response.',
    avgHourlyUsd: 120,
    benchCount: 412,
    blockMonthlyUnitUsd: 440,
    roles: ['Principal AppSec Engineer', 'Red Team Operator', 'Cloud Security Architect'],
  },
  {
    id: 'ai-safety',
    label: 'AI Safety & Red-Teaming',
    shortLabel: 'AI Safety',
    code: 'SAF',
    color: '#FBBF24',
    bgTint: 'rgba(251, 191, 36, 0.12)',
    description: 'Model evals, jailbreak audits, alignment testing, and guardrail design.',
    avgHourlyUsd: 115,
    benchCount: 296,
    blockMonthlyUnitUsd: 430,
    roles: ['AI Safety Evaluator', 'Adversarial Red-Teamer', 'RLHF & Rubric Lead'],
  },
  {
    id: 'compliance',
    label: 'Compliance & Governance',
    shortLabel: 'Compliance',
    code: 'CMP',
    color: '#38BDF8',
    bgTint: 'rgba(56, 189, 248, 0.12)',
    description: 'SOC 2 Type II, ISO 27001, HIPAA, EU AI Act readiness, and audit ops.',
    avgHourlyUsd: 105,
    benchCount: 258,
    blockMonthlyUnitUsd: 380,
    roles: ['SOC 2 & ISO Auditor', 'Regulatory Affairs Lead', 'Healthcare Compliance Specialist'],
  },
  {
    id: 'design',
    label: 'Product & Brand Design',
    shortLabel: 'Design',
    code: 'DSN',
    color: '#E879F9',
    bgTint: 'rgba(232, 121, 249, 0.12)',
    description: 'Product UX, design systems, conversion surfaces, and visual identity.',
    avgHourlyUsd: 88,
    benchCount: 518,
    blockMonthlyUnitUsd: 340,
    roles: ['Staff Product Designer', 'Design Systems Lead', 'Brand & Motion Designer'],
  },
  {
    id: 'finance',
    label: 'Finance & Tax Strategy',
    shortLabel: 'Finance',
    code: 'FIN',
    color: '#34D399',
    bgTint: 'rgba(52, 211, 153, 0.12)',
    description: 'Unit economics, CFO modeling, R&D credits, pricing, and cross-border tax.',
    avgHourlyUsd: 110,
    benchCount: 214,
    blockMonthlyUnitUsd: 390,
    roles: ['Fractional Startup CFO', 'FP&A & Pricing Analyst', 'International Tax Advisor'],
  },
  {
    id: 'operations',
    label: 'GTM, Support & Operations',
    shortLabel: 'Ops & GTM',
    code: 'OPS',
    color: '#FB923C',
    bgTint: 'rgba(251, 146, 60, 0.12)',
    description: 'Enterprise sales ops, trust center, customer success, and release QA.',
    avgHourlyUsd: 78,
    benchCount: 642,
    blockMonthlyUnitUsd: 310,
    roles: ['QA & Release Engineer', 'Solutions Architect', 'Trust & Ops Lead'],
  },
]

export const DOMAIN_MAP: Record<DomainId, DomainMeta> = DOMAINS.reduce(
  (acc, d) => {
    acc[d.id] = d
    return acc
  },
  {} as Record<DomainId, DomainMeta>,
)

export const INITIAL_BENCH: Specialist[] = [
  {
    id: 'HWN-4092',
    name: 'Elena Rostova',
    role: 'Principal AppSec Engineer',
    domain: 'security',
    location: 'Berlin, DE',
    timezone: 'CET',
    yearsExp: 9,
    resumeScore: 97,
    interviewScore: 96,
    overallScore: 97,
    hourlyRate: 128,
    monthlyRate: 12800,
    status: 'benched',
    skills: ['Threat Modeling', 'AWS IAM', 'OIDC/SAML', 'Zero-Trust', 'Pentesting'],
    summary: 'Former staff security architect who led SOC 2 + zero-trust migrations for three fintech launches with zero critical findings.',
    verifiedSignals: [
      'Authored 14 public CVEs & security advisories',
      'Led red-team audit across 40+ microservices',
      'Top 1% AI Architecture & Threat Defense interview score',
    ],
    interviewHighlights: [
      {
        question: 'How would you secure a solo developer’s multi-tenant AI SaaS before their first enterprise contract?',
        answerSummary: 'Outlined strict tenant isolation via RLS, short-lived scoped tokens, prompt-injection egress filtering, and automated SAST/DAST gates within 72 hours.',
        score: 98,
      },
      {
        question: 'Walk through mitigating secret leakage across CI/CD and agentic toolchains.',
        answerSummary: 'Proposed OIDC workload identity, ephemeral vaults, commit-time scanning, and tool-level permission manifests with audit logging.',
        score: 95,
      },
    ],
    languages: ['English', 'German'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-3814',
    name: 'Marcus Vance',
    role: 'Tech & AI IP Attorney',
    domain: 'legal',
    location: 'New York, US',
    timezone: 'EST',
    yearsExp: 11,
    resumeScore: 96,
    interviewScore: 95,
    overallScore: 96,
    hourlyRate: 155,
    monthlyRate: 14900,
    status: 'black-block',
    skills: ['SaaS MSAs', 'AI Licensing', 'GDPR/CCPA', 'IP Strategy', 'DPAs'],
    summary: 'Bar-admitted counsel specializing in software licensing, open-source compliance, AI training rights, and fast-turnaround enterprise MSAs.',
    verifiedSignals: [
      'Closed 220+ enterprise SaaS agreements under 48h redline SLA',
      'Drafted EU AI Act & US state privacy playbooks',
      'Verified NY Bar active standing',
    ],
    interviewHighlights: [
      {
        question: 'What clauses kill solo founders fastest in enterprise procurement redlines?',
        answerSummary: 'Uncapped indemnity on IP/AI output, broad audit rights, vague data retention terms, and auto-terminating SLAs—with concrete counter-draft positions.',
        score: 96,
      },
    ],
    languages: ['English'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-5120',
    name: 'Priya Nair',
    role: 'AI Safety & Red-Team Lead',
    domain: 'ai-safety',
    location: 'Bengaluru, IN',
    timezone: 'IST',
    yearsExp: 7,
    resumeScore: 98,
    interviewScore: 94,
    overallScore: 96,
    hourlyRate: 118,
    monthlyRate: 11600,
    status: 'benched',
    skills: ['Adversarial Evals', 'Prompt Injection', 'Guardrails', 'RLHF', 'Policy Mapping'],
    summary: 'Designs automated eval harnesses and multi-turn adversarial testing suites for production LLM agents and high-risk vertical copilots.',
    verifiedSignals: [
      'Built red-team benchmark covering 4,500+ edge-case prompts',
      'Reduced unsafe tool-call regressions by 91% pre-launch',
      'Published evaluation rubric cited by 3 AI labs',
    ],
    interviewHighlights: [
      {
        question: 'How do you structure continuous safety evals without slowing down daily shipping?',
        answerSummary: 'Tiered eval pyramid: fast deterministic assertions on every PR, LLM-judge regression suite nightly, and human adversarial sweeps before major releases.',
        score: 95,
      },
    ],
    languages: ['English', 'Hindi'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-2941',
    name: 'Kenji Takahashi',
    role: 'Staff Distributed Systems Engineer',
    domain: 'engineering',
    location: 'Tokyo, JP',
    timezone: 'JST',
    yearsExp: 10,
    resumeScore: 95,
    interviewScore: 98,
    overallScore: 97,
    hourlyRate: 112,
    monthlyRate: 11200,
    status: 'benched',
    skills: ['Rust', 'TypeScript', 'PostgreSQL', 'Kubernetes', 'Kafka'],
    summary: 'Builds ultra-reliable backends, billing pipelines, and multi-region infrastructure that turn prototypes into enterprise-grade systems.',
    verifiedSignals: [
      'Scaled event pipeline from 2k to 180k req/sec at 99.995% uptime',
      'Top 0.8% live system design score in Hawen AI interview',
      'Open-source maintainer (11k+ GitHub stars)',
    ],
    interviewHighlights: [
      {
        question: 'How do you migrate a single-region monolith with live paying customers to zero-downtime multi-region?',
        answerSummary: 'Expand/contract schema discipline, dual-write shadow verification, read-replica promotion with canary routing, and instant rollback runbooks.',
        score: 98,
      },
    ],
    languages: ['English', 'Japanese'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-6073',
    name: 'Amara Okafor',
    role: 'SOC 2 & ISO 27001 Auditor',
    domain: 'compliance',
    location: 'London, UK',
    timezone: 'GMT',
    yearsExp: 8,
    resumeScore: 94,
    interviewScore: 93,
    overallScore: 94,
    hourlyRate: 108,
    monthlyRate: 10400,
    status: 'black-block',
    skills: ['SOC 2 Type II', 'ISO 27001', 'HIPAA', 'Vanta/Drata', 'Risk Registers'],
    summary: 'Takes startups from zero policies to audit-ready SOC 2 Type II and HIPAA compliance without slowing down product velocity.',
    verifiedSignals: [
      'Completed 38 successful Type II & ISO audits',
      'Average readiness timeline: 6 weeks with automated evidence',
      'Verified CISA & Lead Auditor credentials',
    ],
    interviewHighlights: [
      {
        question: 'What is the minimum viable control stack for a 1-person dev selling to mid-market banks?',
        answerSummary: 'Automated MDM + SSO, versioned access reviews, change-management PR gates, backup restore drills, and a live Trust Center with pen-test attestation.',
        score: 94,
      },
    ],
    languages: ['English'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-7428',
    name: 'Sofia Mendoza',
    role: 'Staff Product & Systems Designer',
    domain: 'design',
    location: 'Madrid, ES',
    timezone: 'CET',
    yearsExp: 8,
    resumeScore: 93,
    interviewScore: 95,
    overallScore: 94,
    hourlyRate: 92,
    monthlyRate: 9100,
    status: 'benched',
    skills: ['Design Systems', 'Figma', 'React/CSS', 'UX Architecture', 'Conversion'],
    summary: 'Transforms technical developer products into calm, authoritative, high-converting interfaces backed by tokenized component libraries.',
    verifiedSignals: [
      'Shipped 5 production design systems used by 40+ engineers',
      'Increased onboarding completion by 34% across B2B SaaS clients',
      'Hands-on prototyping in React & Tailwind',
    ],
    interviewHighlights: [
      {
        question: 'How do you preserve speed while keeping visual craft high for a solo founder?',
        answerSummary: 'Lock down strict spacing, type scale, and token constraints on day one, then ship reusable shells instead of one-off marketing screens.',
        score: 95,
      },
    ],
    languages: ['English', 'Spanish'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-8315',
    name: 'David Lindqvist',
    role: 'Fractional Startup CFO',
    domain: 'finance',
    location: 'Stockholm, SE',
    timezone: 'CET',
    yearsExp: 12,
    resumeScore: 95,
    interviewScore: 92,
    overallScore: 94,
    hourlyRate: 122,
    monthlyRate: 11800,
    status: 'benched',
    skills: ['SaaS Metrics', 'Unit Economics', 'Pricing', 'Tax Structuring', 'Data Rooms'],
    summary: 'Helps founders and technical teams price enterprise contracts accurately, manage global tax exposure, and optimize gross margins.',
    verifiedSignals: [
      'Advised 24+ software companies through $2M–$80M ARR',
      'Modeled usage-based & hybrid AI COGS pricing for 9 teams',
      'Verified CPA / Chartered Accountant equivalent',
    ],
    interviewHighlights: [
      {
        question: 'How should a solo AI founder price high-variance token and compute costs?',
        answerSummary: 'Anchor plans around committed seat/block tiers with soft fairness bands, hard margin floors, and automatic enterprise overage triggers.',
        score: 93,
      },
    ],
    languages: ['English', 'Swedish'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-9044',
    name: 'Tariq Hassan',
    role: 'Solutions & Trust Ops Lead',
    domain: 'operations',
    location: 'Toronto, CA',
    timezone: 'EST',
    yearsExp: 7,
    resumeScore: 91,
    interviewScore: 93,
    overallScore: 92,
    hourlyRate: 82,
    monthlyRate: 8100,
    status: 'benched',
    skills: ['Security Questionnaires', 'QA Automation', 'Enterprise Onboarding', 'SLAs'],
    summary: 'Clears enterprise procurement queues, runs structured release QA, and operates 24/7 customer trust workflows.',
    verifiedSignals: [
      'Cleared 400+ SIG/CAIQ security questionnaires',
      'Cut enterprise onboarding cycle from 28 days to 6 days',
      'Built automated regression checks across web + API surfaces',
    ],
    interviewHighlights: [
      {
        question: 'How do you handle a 250-question bank security assessment arriving on Friday?',
        answerSummary: 'Map against pre-verified evidence library, escalate only net-new architectural deltas to AppSec, and return an executive-ready package Monday morning.',
        score: 94,
      },
    ],
    languages: ['English', 'Arabic'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-1182',
    name: 'Hannah Brooks',
    role: 'ML Infrastructure Engineer',
    domain: 'engineering',
    location: 'Austin, US',
    timezone: 'CST',
    yearsExp: 6,
    resumeScore: 94,
    interviewScore: 93,
    overallScore: 94,
    hourlyRate: 106,
    monthlyRate: 10200,
    status: 'black-block',
    skills: ['Python', 'vLLM', 'CUDA', 'Kubernetes', 'Observability'],
    summary: 'Optimizes inference latency, GPU cost efficiency, and evaluation pipelines for production AI applications.',
    verifiedSignals: [
      'Reduced p95 LLM inference latency by 58% at scale',
      'Built automated shadow-traffic eval infrastructure',
    ],
    interviewHighlights: [
      {
        question: 'What is your first move when inference bills double overnight?',
        answerSummary: 'Audit prompt token inflation, introduce semantic caching and quantized routing for low-complexity tasks, and inspect retry storms.',
        score: 94,
      },
    ],
    languages: ['English'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-2239',
    name: 'Claire Dubois',
    role: 'Privacy & EU AI Act Counsel',
    domain: 'legal',
    location: 'Paris, FR',
    timezone: 'CET',
    yearsExp: 9,
    resumeScore: 95,
    interviewScore: 96,
    overallScore: 96,
    hourlyRate: 142,
    monthlyRate: 13800,
    status: 'benched',
    skills: ['EU AI Act', 'GDPR', 'Data Transfers', 'Risk Classification', 'DPO'],
    summary: 'Guides global AI builders through EU AI Act classification, cross-border data flows, and regulator-ready documentation.',
    verifiedSignals: [
      'Advised 15+ US/EU AI startups on market entry',
      'Certified IAPP CIPP/E & CIPM',
    ],
    interviewHighlights: [
      {
        question: 'How should a developer classify a B2B hiring or legal screening AI tool?',
        answerSummary: 'Walked through Annex III high-risk triggers, human-oversight obligations, conformity logs, and technical documentation requirements.',
        score: 96,
      },
    ],
    languages: ['English', 'French'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-3377',
    name: 'Mateo Silva',
    role: 'Cloud Security & Red Team Operator',
    domain: 'security',
    location: 'São Paulo, BR',
    timezone: 'BRT',
    yearsExp: 7,
    resumeScore: 93,
    interviewScore: 95,
    overallScore: 94,
    hourlyRate: 104,
    monthlyRate: 9900,
    status: 'benched',
    skills: ['Offensive Security', 'GCP/AWS', 'Kubernetes', 'API Audits', 'Bug Bounty'],
    summary: 'Simulates real-world attackers against APIs, multi-tenant SaaS products, and agentic tool connectors before customers find flaws.',
    verifiedSignals: [
      'Top 50 ranked researcher on major disclosure platforms',
      'Delivered 60+ executive penetration test reports',
    ],
    interviewHighlights: [
      {
        question: 'Where do AI-enabled web apps break most often under offensive testing?',
        answerSummary: 'SSRF via fetch tools, insecure direct object references in RAG stores, and missing per-user authorization checks on background workers.',
        score: 95,
      },
    ],
    languages: ['English', 'Portuguese'],
    personalInterviewReady: true,
  },
  {
    id: 'HWN-4451',
    name: 'Dr. Mei-Ling Zhou',
    role: 'Alignment & Policy Evaluator',
    domain: 'ai-safety',
    location: 'Singapore, SG',
    timezone: 'SGT',
    yearsExp: 8,
    resumeScore: 97,
    interviewScore: 97,
    overallScore: 97,
    hourlyRate: 132,
    monthlyRate: 12900,
    status: 'black-block',
    skills: ['Model Safety', 'Bio/Cyber Evals', 'Rubric Design', 'Benchmarking'],
    summary: 'PhD researcher designing frontier risk evaluations, domain rubrics, and human-in-the-loop oversight protocols.',
    verifiedSignals: [
      'Published 9 peer-reviewed papers on AI evaluation reliability',
      'Led 40-person expert evaluator pool for safety testing',
    ],
    interviewHighlights: [
      {
        question: 'How do you prevent rubric drift when 50+ reviewers grade complex model outputs?',
        answerSummary: 'Gold-set calibration rounds, inter-rater agreement tracking (Cohen’s kappa), failure-mode taxonomies, and blinded adjudicator queues.',
        score: 97,
      },
    ],
    languages: ['English', 'Mandarin'],
    personalInterviewReady: true,
  },
]

export const BLACK_BLOCK_PRESETS: BlackBlockPreset[] = [
  {
    id: 'launch-10',
    name: 'Launch Block',
    size: 10,
    tagline: 'Instant executive armor for a solo founder shipping v1.',
    idealFor: 'Solo devs going from prototype to paying customers',
    allocation: {
      engineering: 3,
      legal: 1,
      security: 2,
      'ai-safety': 1,
      compliance: 1,
      design: 1,
      finance: 0,
      operations: 1,
    },
  },
  {
    id: 'scale-25',
    name: 'Scale Block',
    size: 25,
    tagline: 'Ship faster with dedicated security, legal, and AI safety cells.',
    idealFor: 'Profitable solo founders & 2–3 person studios',
    allocation: {
      engineering: 8,
      legal: 3,
      security: 4,
      'ai-safety': 3,
      compliance: 2,
      design: 2,
      finance: 1,
      operations: 2,
    },
  },
  {
    id: 'shield-50',
    name: 'Shield Block',
    size: 50,
    tagline: 'Full cross-domain coverage ready for enterprise procurement.',
    idealFor: 'High-velocity AI products closing mid-market deals',
    allocation: {
      engineering: 16,
      legal: 5,
      security: 7,
      'ai-safety': 6,
      compliance: 5,
      design: 4,
      finance: 3,
      operations: 4,
    },
  },
  {
    id: 'org-100',
    name: 'Org Block',
    size: 100,
    tagline: 'An entire 100-person multidisciplinary organization on tap.',
    idealFor: 'Breakout launches & multi-product solo operators',
    allocation: {
      engineering: 34,
      legal: 10,
      security: 14,
      'ai-safety': 12,
      compliance: 10,
      design: 8,
      finance: 4,
      operations: 8,
    },
  },
  {
    id: 'sovereign-200',
    name: 'Sovereign Block',
    size: 200,
    tagline: 'Maximum bench firepower across every critical discipline.',
    idealFor: 'Global deployments, heavy compliance & rapid expansion',
    allocation: {
      engineering: 68,
      legal: 20,
      security: 28,
      'ai-safety': 24,
      compliance: 20,
      design: 14,
      finance: 10,
      operations: 16,
    },
  },
]

export const ENTERPRISE_PRESETS: EnterprisePreset[] = [
  {
    id: 'balanced-40',
    name: '10 / 10 / 10 / 10 Audit Stack',
    description: '10 Engineers, 10 Legal Counsel, 10 Security Analysts, 10 AI Safety Reviewers.',
    counts: {
      engineering: 10,
      legal: 10,
      security: 10,
      'ai-safety': 10,
    },
    personalRevetting: true,
  },
  {
    id: 'ai-lab-eval',
    name: 'AI Lab Safety Blitz',
    description: '25 AI Safety Red-Teamers, 15 Engineers, 5 Legal/Compliance Reviewers.',
    counts: {
      'ai-safety': 25,
      engineering: 15,
      legal: 3,
      compliance: 2,
    },
    personalRevetting: true,
  },
  {
    id: 'fintech-launch',
    name: 'Enterprise Compliance Pod',
    description: '8 Compliance Auditors, 6 AppSec Engineers, 4 Privacy Counsel, 6 Backend Engineers.',
    counts: {
      compliance: 8,
      security: 6,
      legal: 4,
      engineering: 6,
    },
    personalRevetting: false,
  },
]

export const INTERVIEW_QUESTIONS_BY_DOMAIN: Record<DomainId, string[]> = {
  engineering: [
    'A solo founder’s MVP suddenly hits 100x traffic with a single Postgres instance and no rate limiting. What do you stabilize in the first 4 hours?',
    'Describe a time you diagnosed a subtle production failure across distributed services. How did you isolate root cause?',
    'How do you balance shipping speed with security and maintainability for high-growth teams?',
  ],
  legal: [
    'A startup is signing its first Fortune 500 SaaS deal using LLM APIs. Which three contract clauses do you redline immediately?',
    'How do you structure IP ownership and open-source compliance for a fast-shipping technical founder?',
    'Walk through how you reconcile GDPR data deletion requests with audit logging and model pipelines.',
  ],
  security: [
    'You inherit a newly launched AI SaaS product with 24 hours before a customer pentest. What are your top 4 high-impact checks?',
    'How do you prevent indirect prompt injection from turning into data exfiltration when agents have tool access?',
    'Describe your approach to zero-trust secret management across CI/CD and ephemeral compute.',
  ],
  'ai-safety': [
    'How would you design an adversarial red-team suite for a customer-facing agent that can trigger financial or legal actions?',
    'When 30+ evaluators score ambiguous model outputs, how do you measure and maintain inter-rater reliability?',
    'What signals tell you a guardrail is creating false refusals vs. genuinely stopping risk?',
  ],
  compliance: [
    'How do you take a 1-person developer team from zero policies to SOC 2 Type II readiness in under 8 weeks?',
    'Which controls overlap between ISO 27001, SOC 2, and EU AI Act readiness so teams only build them once?',
    'What is the most common evidence failure you catch right before an external audit begins?',
  ],
  design: [
    'How do you turn a complex developer workflow into an interface a non-expert founder immediately trusts?',
    'Walk through how you build a compact design system that supports 5x product velocity without visual drift.',
    'How do you decide when to add visual richness versus brutal architectural restraint?',
  ],
  finance: [
    'How do you design predictable monthly pricing when underlying AI inference and specialist costs fluctuate?',
    'What metrics belong on a solo founder’s one-page executive financial cockpit?',
    'How should a global product handle VAT/GST, contractor compliance, and R&D credit capture?',
  ],
  operations: [
    'An enterprise buyer sends a 200-item security questionnaire with a 48-hour deadline. Walk through your execution workflow.',
    'How do you run QA and release gates when code ships multiple times per day?',
    'What operational playbooks turn a collection of specialists into a cohesive team inside 72 hours?',
  ],
}

export const SAMPLE_RESUMES: Record<DomainId, { name: string; role: string; text: string }> = {
  engineering: {
    name: 'Jordan Mercer',
    role: 'Senior Full-Stack & Distributed Systems Engineer',
    text: `Jordan Mercer — Senior Systems Engineer (8+ yrs)
Experience:
• Staff Backend Engineer @ Meridian Cloud (2022–2026): Architected multi-region TypeScript/Rust API gateway handling 140k req/sec at 99.99% uptime. Built automated Postgres sharding and zero-downtime migration tooling.
• Senior Full-Stack Engineer @ FluxPay (2019–2022): Led billing ledger rewrite in Go & React, eliminated double-charge bugs, and reduced API p95 latency by 62%.
Skills: TypeScript, React, Rust, Go, PostgreSQL, Kubernetes, Terraform, OpenTelemetry, SOC 2 engineering controls.
Education: B.S. Computer Science, University of Waterloo.`,
  },
  legal: {
    name: 'Nadia Alvarez',
    role: 'Commercial Tech & AI Privacy Counsel',
    text: `Nadia Alvarez, JD, CIPP/E — Technology & Privacy Counsel (9+ yrs)
Experience:
• Senior Counsel @ Stratos AI (2023–2026): Closed 180+ enterprise MSAs/DPAs, authored AI acceptable use & licensing framework, led EU AI Act readiness assessment.
• Associate Attorney @ Hale & Porter LLP (2017–2023): Advised SaaS startups on IP protection, open-source license audits, GDPR/CCPA compliance, and commercial partnerships.
Credentials: Active Bar License (CA), IAPP CIPP/E.`,
  },
  security: {
    name: 'Viktor Kovács',
    role: 'AppSec & Offensive Security Engineer',
    text: `Viktor Kovács — Principal AppSec Engineer (8+ yrs)
Experience:
• Lead Product Security @ ShieldStack (2021–2026): Ran threat modeling for 30+ launches, hardened AWS/Kubernetes zero-trust architecture, remediated critical OAuth & SSRF vulnerabilities.
• Senior Penetration Tester @ Redline Cyber (2018–2021): Conducted web, API, and cloud red-team engagements for fintech and healthcare firms.
Certifications: OSCP, AWS Security Specialty.`,
  },
  'ai-safety': {
    name: 'Dr. Aisha Rahman',
    role: 'AI Safety & Adversarial Eval Lead',
    text: `Dr. Aisha Rahman — AI Safety Researcher (7+ yrs)
Experience:
• Evaluation Lead @ Northstar Frontier Lab (2023–2026): Built 5,000-prompt adversarial red-team harness covering prompt injection, tool misuse, and policy drift. Managed 35 expert domain raters.
• ML Researcher @ DeepEval Group (2019–2023): Designed rubric calibration systems and automated LLM-judge verification pipelines.
Education: Ph.D. Machine Learning & AI Reliability.`,
  },
  compliance: {
    name: 'Samuel Osei',
    role: 'SOC 2, ISO 27001 & HIPAA Lead Auditor',
    text: `Samuel Osei, CISA — Compliance & GRC Lead (8+ yrs)
Experience:
• Director of Compliance @ TrustGrid (2022–2026): Guided 28 high-growth startups through SOC 2 Type II, ISO 27001, and HIPAA audits with zero qualified opinions.
• Senior Risk Auditor @ Grant Thornton (2018–2022): Led ITGC, cloud governance, and regulatory readiness reviews.`,
  },
  design: {
    name: 'Lina Lindholm',
    role: 'Staff Product Designer & Design Systems Lead',
    text: `Lina Lindholm — Staff Product Designer (7+ yrs)
Experience:
• Staff Designer @ LinearCraft (2022–2026): Built multi-brand Figma + React token system across 14 product squads; improved trial-to-paid conversion by 31%.
• Senior UX Designer @ NordStack (2019–2022): Designed developer dashboards, billing workflows, and high-trust enterprise onboarding.`,
  },
  finance: {
    name: 'Robert Chen',
    role: 'Fractional CFO & SaaS Pricing Strategist',
    text: `Robert Chen, CPA — Fractional CFO (11+ yrs)
Experience:
• Fractional CFO @ SaaS Partners (2021–2026): Built unit-economics, AI COGS margin models, and enterprise pricing architectures for 19 startups ($1M–$65M ARR).
• VP Finance @ CloudLedger (2016–2021): Owned board reporting, global tax compliance, and SOC 1 financial controls.`,
  },
  operations: {
    name: 'Maya Patel',
    role: 'Enterprise Trust & Operations Lead',
    text: `Maya Patel — Trust & GTM Operations Lead (7+ yrs)
Experience:
• Head of Trust Ops @ VerityCloud (2022–2026): Cleared 350+ enterprise security questionnaires, built automated QA release gates, and reduced onboarding time by 74%.
• Operations Manager @ ShipFast Systems (2019–2022): Managed SLA incident response and cross-functional delivery pods.`,
  },
}

/** Calculates tiered monthly price per unit for a Block of size 10–200. */
export function calculateBlockPricing(
  allocation: Record<DomainId, number>,
  annual: boolean,
  personalRevetting: boolean,
) {
  const totalSeats = Object.values(allocation).reduce((sum, n) => sum + n, 0)
  const rawMonthly = (Object.entries(allocation) as [DomainId, number][]).reduce(
    (sum, [domainId, count]) => sum + count * DOMAIN_MAP[domainId].blockMonthlyUnitUsd,
    0,
  )

  // Volume discount scales smoothly from 10 to 200 seats
  let volumeDiscountRate = 0
  if (totalSeats >= 150) volumeDiscountRate = 0.28
  else if (totalSeats >= 100) volumeDiscountRate = 0.22
  else if (totalSeats >= 50) volumeDiscountRate = 0.16
  else if (totalSeats >= 25) volumeDiscountRate = 0.1
  else if (totalSeats >= 15) volumeDiscountRate = 0.05

  const afterVolume = rawMonthly * (1 - volumeDiscountRate)
  const afterBilling = annual ? afterVolume * 0.85 : afterVolume
  const revettingMonthlyAdd = personalRevetting ? totalSeats * 45 : 0
  const totalMonthly = Math.round(afterBilling + revettingMonthlyAdd)
  const effectivePerSeat = totalSeats > 0 ? Math.round(totalMonthly / totalSeats) : 0
  const totalSavings = Math.round(rawMonthly - afterBilling)

  return {
    totalSeats,
    rawMonthly: Math.round(rawMonthly),
    volumeDiscountPct: Math.round(volumeDiscountRate * 100),
    annualDiscountPct: annual ? 15 : 0,
    revettingMonthlyAdd,
    totalMonthly,
    effectivePerSeat,
    totalSavings,
  }
}

export function rebalanceAllocationToSize(
  current: Record<DomainId, number>,
  targetSize: number,
): Record<DomainId, number> {
  const clamped = Math.max(10, Math.min(200, Math.round(targetSize)))
  const entries = Object.entries(current) as [DomainId, number][]
  const currentTotal = entries.reduce((sum, [, v]) => sum + v, 0)

  if (currentTotal === 0) {
    return {
      engineering: Math.round(clamped * 0.3),
      legal: Math.max(1, Math.round(clamped * 0.1)),
      security: Math.max(1, Math.round(clamped * 0.15)),
      'ai-safety': Math.max(1, Math.round(clamped * 0.1)),
      compliance: Math.max(1, Math.round(clamped * 0.1)),
      design: Math.max(1, Math.round(clamped * 0.1)),
      finance: Math.max(0, Math.round(clamped * 0.05)),
      operations: Math.max(0, clamped - (
        Math.round(clamped * 0.3) +
        Math.max(1, Math.round(clamped * 0.1)) +
        Math.max(1, Math.round(clamped * 0.15)) +
        Math.max(1, Math.round(clamped * 0.1)) +
        Math.max(1, Math.round(clamped * 0.1)) +
        Math.max(1, Math.round(clamped * 0.1)) +
        Math.max(0, Math.round(clamped * 0.05))
      )),
    }
  }

  const next = { ...current }
  let sum = 0
  entries.forEach(([id, val], idx) => {
    if (idx === entries.length - 1) return
    const scaled = Math.max(0, Math.round((val / currentTotal) * clamped))
    next[id] = scaled
    sum += scaled
  })

  const lastId = entries[entries.length - 1][0]
  next[lastId] = Math.max(0, clamped - sum)

  // Adjust rounding drift if lastId clamped to 0
  const finalSum = Object.values(next).reduce((a, b) => a + b, 0)
  const diff = clamped - finalSum
  if (diff !== 0) {
    next.engineering = Math.max(0, next.engineering + diff)
  }

  return next
}
