export const stats = [
  { n: '5 yrs', l: 'in banking technology' },
  { n: '5', l: 'side projects shipped' },
  { n: 'Semi-finalist', l: 'AWS 10,000 AI Challenge' },
  { n: 'v0.2.5', l: 'QuantumOps, live on the Claude plugin marketplace' },
];

// Personal and hackathon projects only. Add new ones to this list.
export const projects = [
  {
    slug: 'release-readiness',
    title: 'Release Readiness',
    when: 'December 2026',
    tag: 'Atlassian Codegeist 2026',
    summary:
      'A Forge app and Rovo agent for Jira that answers “is this release ready to ship on its date?” with a verdict, a score out of 100 and a linked finding for every problem.',
    points: [
      'Checks every ticket in a Jira release: blocked work, open bugs, overdue, unfinished and stale tickets, plus work moved out of the release.',
      'Test gates (regression, backout, volumetric) pass only when Done, evidenced, signed off and newer than the last code change.',
      'Code decides the verdict and score, covered by 18 unit tests; the Rovo agent only explains, with a link for every claim.',
      'Three ways in: a Rovo agent, a Jira project page and MCP tools, all backed by the same engine.',
      'Upcoming-releases overview, hourly re-checks, a readiness trend chart and email alerts when a release slips.',
      'Runs entirely on Atlassian Forge: no outside servers, and no data leaves the Jira site.',
    ],
    stack: ['Atlassian Forge', 'Rovo agent', 'MCP', 'Jira REST API', 'React (UI Kit)', 'JavaScript'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nimit708/release-readiness' },
      { label: 'Launch post', href: '/blog/release-readiness-for-jira/' },
      { label: 'Devpost', href: 'https://devpost.com/software/release-readiness' },
      { label: 'Demo video', href: 'https://www.youtube.com/watch?v=1sev-cpx7i4' },
    ],
  },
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
    links: [
      { label: 'Project write-up on AWS Builder Center', href: 'https://builder.aws.com/content/3ABR9suLqQKaASR1RaDyAqwvEKi/aideas-zero-incident' },
    ],
  },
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
          'Oversee 10–12 non-production AWS accounts and support environments, release and product managers by resolving cloud and pipeline issues.',
          'Support feature teams on multi-tenant environments built on reusable CloudFormation modules, Jenkins pipelines and AWS account infrastructure.',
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
