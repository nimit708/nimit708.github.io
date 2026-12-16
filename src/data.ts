export const stats = [
  { n: '5 yrs', l: 'in banking technology' },
  { n: '6–8h → 2–3h', l: 'release time after Blue-Green' },
  { n: '13–14', l: 'feature teams supported' },
  { n: 'Semi-finalist', l: 'AWS 10,000 AI Challenge' },
];

export const projects = [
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
  },
  {
    slug: 'blue-green',
    title: 'Blue-Green releases for UK Mortgages',
    when: 'Barclays · 2023 – present',
    tag: 'Zero-downtime delivery',
    summary:
      'End-to-end Blue-Green deployment pipelines for the Mortgage Application Experience: deploy to the passive stack, then go live by switching traffic.',
    points: [
      'Traffic moves between stacks through Route 53 A-record changes driven by Jenkins.',
      'Release time fell from 6–8 hours to 2–3 hours, with no out-of-hours release windows.',
      'Rollback is near-instant: switch traffic back to the previous stack.',
      'NLB certificates are created, attached and renewed automatically by the pipeline.',
    ],
    stack: ['Jenkins', 'Route 53', 'CloudFormation', 'NLB', 'ECS'],
  },
  {
    slug: 'anti-virus',
    title: 'First cloud anti-virus integration at the bank',
    when: 'Barclays · co-delivered',
    tag: 'Security',
    summary:
      'The first third-party anti-virus integration on cloud across Barclays, protecting uploaded documents from threats. Now reused by other teams.',
    points: [
      'Onboarded the vendor’s binaries into the bank’s internal environment.',
      'Deployed them on ECS for document threat protection.',
      'Built so other teams could adopt the same implementation.',
    ],
    stack: ['ECS', 'S3', 'CloudFormation', 'Jenkins'],
  },
  {
    slug: 'resilience',
    title: 'Resilience testing with AWS FIS',
    when: 'Barclays · 2026',
    tag: 'Reliability',
    summary:
      'Set up fault-injection testing for the mortgage platform, so failure modes are found in controlled experiments rather than in production.',
    points: [
      'Experiments built on AWS Fault Injection Service against non-production stacks.',
      'Paired with CloudWatch dashboards to see the blast radius and recovery.',
    ],
    stack: ['AWS FIS', 'CloudWatch', 'CloudFormation'],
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
