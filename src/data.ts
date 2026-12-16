export const stats = [
  { n: '5 yrs', l: 'in banking technology' },
  { n: '6–8h → 2–3h', l: 'release time, after Blue-Green' },
  { n: '13–14', l: 'feature teams supported' },
  { n: 'Semi-finalist', l: 'AWS 10,000 AI Challenge' },
];

// Personal and hackathon projects only. Add new ones to this list.
export const projects = [
  {
    slug: 'quantumops',
    title: 'QuantumOps',
    when: 'December 2026',
    tag: 'Live on the Claude plugin marketplace · v0.2.5',
    summary:
      'CI/CD for quantum code, with post-quantum crypto checks for code and AWS Terraform. A Python CLI, a GitHub Actions gate and a Claude plugin.',
    points: [
      'Tests Qiskit circuits on a seeded simulator and tracks their compiled cost (depth, two-qubit gates) against a baseline.',
      'A pull-request gate posts one report comment and sets pass / warn / fail; reviewed numbers become the new baseline on merge.',
      'Scans code and AWS Terraform for quantum-vulnerable crypto (RSA, ECC, old TLS) and suggests ML-DSA / ML-KEM fixes by priority.',
      'Published on the Claude plugin marketplace (v0.2.5): commands explain results and draft summaries. Python decides pass or fail; Claude only explains.',
    ],
    stack: ['Python', 'Qiskit', 'GitHub Actions', 'Terraform', 'Claude plugin'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nimit708/quantumops' },
      { label: 'Launch post', href: '/blog/introducing-quantumops/' },
    ],
  },
  {
    slug: 'ops-pilot',
    title: 'Ops Pilot',
    when: 'August 2026',
    tag: 'OpenAI Build Week hackathon',
    summary:
      'An AI workflow assistant that turns engineering conversations into structured operational actions, with humans always in control through an approval step.',
    points: [
      'Reads messages from configured Slack channels.',
      'A configurable GPT-5.6 model identifies actionable work, severity, ownership and the workflows needed.',
      'Creates reviewable proposals for Jira, Slack triage, Outlook and Confluence before any action runs.',
      'Generates meeting notes and resolved-incident write-ups, ready to publish to Confluence.',
      'Produces end-of-day summaries, sent manually or by a timezone-aware 5 PM scheduler.',
      'Microsoft OAuth login, consent controls and audit activity for enterprise use.',
    ],
    stack: ['OpenAI GPT-5.6', 'Slack', 'Jira', 'Confluence', 'Outlook', 'Microsoft OAuth'],
    links: [
      { label: 'Read the build write-up on Medium', href: 'https://medium.com/@sharma.nimit/building-opspilot-an-ai-operations-copilot-for-engineering-teams-with-openai-codex-b9fb025efcd2' },
    ],
  },
  {
    slug: 'interview-edge',
    title: 'Interview Edge',
    when: 'April 2026',
    tag: 'Amazon Nova AI Hackathon',
    summary:
      'A free AI mock-interview coach: upload your CV and a job description, answer tailored questions by voice, and get personalised feedback and a score.',
    points: [
      'Generates realistic interview questions tailored to your CV and the job description.',
      'You answer out loud, using your voice.',
      'Gives personalised feedback and a performance score.',
      'Built with a university friend.',
      'Next: multilingual practice, and behavioural, technical and situational question sets.',
    ],
    stack: ['Amazon Nova', 'AWS', 'Voice input'],
    links: [
      { label: 'Project write-up on AWS Builder Center', href: 'https://builder.aws.com/content/3AzBsrk9Hx7edqMoArqz0fsQ1vK/aws-nova-challenge-interview-edge' },
    ],
  },
  {
    slug: 'zero-incident',
    title: 'Zero Incident',
    when: 'February 2026',
    tag: 'AWS 10,000 AI Challenge · semi-finalist',
    summary:
      'A self-learning incident management system that detects, routes and remediates AWS infrastructure issues in real time.',
    points: [
      'Amazon Bedrock does the reasoning: it reads the signal, decides what kind of incident it is and picks a fix.',
      'Fixes run as tightly scoped Lambda functions, so the AI can only take actions it has been explicitly allowed.',
      'Step Functions keeps the orchestration deterministic and auditable, step by step.',
      'A knowledge base learns from each resolved incident, so repeat issues get fixed faster.',
      'Real-time observability shows every detection, decision and action as it happens.',
    ],
    stack: ['Amazon Bedrock', 'Lambda', 'Step Functions', 'CloudWatch', 'Python'],
    links: [] as { label: string; href: string }[], // e.g. { label: 'GitHub', href: '...' }
  },
];

// Short, high-level summary of day-job work for the About section.
export const workHighlights = [
  'Zero-downtime Blue-Green releases for the UK Mortgages platform',
  'Reusable AWS and Jenkins foundations used by 13–14 feature teams',
  'Security and reliability work, including cloud compliance and resilience testing',
  'Mentoring graduate engineers',
];

export const experience = [
  {
    org: 'Barclays',
    place: 'Knutsford, UK',
    roles: [
      {
        title: 'AVP – Technology Developer, UK Mortgages',
        when: 'March 2026 – present',
        points: [
          'Deliver DevOps for Barclays UK Mortgages across AWS platform engineering, Jenkins CI/CD automation, secure releases and production reliability.',
          'Worked on delivering the Blue-Green deployment system: releases deploy to the passive stack and go live by switching traffic, giving zero downtime and no out-of-hours release windows.',
          'Cut release time from 6–8 hours to 2–3 hours, with near-instant rollbacks by switching traffic back to the previous stack.',
          'Oversee 10–12 non-production AWS accounts and support environments, release and product managers by resolving cloud and pipeline issues.',
          'Support 13–14 feature teams on multi-tenant environments built on reusable CloudFormation modules, Jenkins pipelines and AWS account infrastructure.',
          'Set up resilience testing for the mortgage platform using AWS Fault Injection Service (FIS).',
          'Troubleshoot production issues and mentor graduate engineers onto live project work.',
        ],
      },
      {
        title: 'BA4 – Technology Developer, UK Mortgages',
        when: 'October 2023 – February 2026',
        points: [
          'Built the AWS, Jenkins and security foundations for the Mortgage Application Experience (MAE): feature-team environments, automated delivery and resilient production operations.',
          'Co-delivered the bank’s first cloud third-party anti-virus integration, reused by other teams.',
          'Remediated cloud compliance issues and configured secure AWS DataSync hybrid transfers.',
          'Mentored graduate engineers from 2024 onwards.',
        ],
      },
      {
        title: 'Graduate Technology Developer',
        when: 'August 2021 – October 2023',
        points: [
          'Rotated across Corporate & Investment Banking and UK Retail, in Java component testing and DevOps.',
          'Led cyber vulnerability remediation and certificate renewals for the Mortgage Application, Presentation and Support servers.',
          'Component-tested interfaces in the Trade Middleware Integration Layer using Java, Citrus, IBM MQ and ELK.',
          'Set up a shared test data platform across three test environments with Jenkins and OpenShift.',
        ],
      },
    ],
  },
  {
    org: 'AD Aerospace',
    place: 'Stockport, UK',
    roles: [
      {
        title: 'Software Engineer Design Intern',
        when: 'August 2020 – January 2021',
        points: ['Worked in C# on a backwards-compatible Video Server Unit for current and upcoming products.'],
      },
    ],
  },
];

export const skills = [
  { k: 'Cloud', v: 'AWS (CloudFormation, ECS, S3, Lambda, Step Functions, Bedrock, DataSync, NLB), OpenShift' },
  { k: 'CI/CD and releases', v: 'Jenkins, Blue-Green deployments, release automation' },
  { k: 'Security and reliability', v: 'Vulnerability remediation, certificate management, cloud compliance, AWS FIS, CloudWatch, ELK' },
  { k: 'Programming', v: 'Java, Python, SQL, C#, Groovy, APIs' },
  { k: 'GenAI', v: 'Amazon Bedrock, AI-assisted development (Copilot, Claude)' },
  { k: 'Ways of working', v: 'Agile delivery, mentoring' },
];

export const education = [
  {
    title: 'Post Graduate Program in Cloud Computing',
    org: 'Caltech CTME',
    when: 'October 2024 – May 2025',
    note: 'AWS Cloud Fundamentals, AWS Solutions Architect, DevOps in AWS, AZ-104, AZ-305',
  },
  {
    title: 'BEng (Hons) Computer Systems Engineering',
    org: 'The University of Manchester',
    when: 'September 2018 – July 2021',
    note: 'Software Engineering, Algorithms and Data Structures, Machine Learning and Optimisation, Operating Systems, Databases, OOP with Java',
  },
];

export const extras = [
  { k: 'Certification', v: 'ICAgile Certified Professional (Agile Fundamentals)' },
  { k: 'Languages', v: 'English (full professional), Hindi (native)' },
];
