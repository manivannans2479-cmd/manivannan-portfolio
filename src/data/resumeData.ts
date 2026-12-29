export interface SubRole {
  id: string;
  title: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  isCurrent: boolean;
  summary: string;
  highlights?: string[];
  subRoles?: SubRole[];
  toolsUsed: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  focusLabel: string;
  description: string;
  items: {
    name: string;
    context?: string;
    roles?: string[];
  }[];
}

export interface CapabilityPillar {
  index: string;
  title: string;
  description: string;
  evidence: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export const resumeData = {
  personal: {
    name: 'Manivannan S',
    initials: 'MS',
    headline: 'Senior List Building Executive (LDR) · Research Analyst · Quality Associate',
    tagline:
      'Translating market intelligence, financial research, and Salesforce CRM operations into accurate, decision-ready data that supports revenue and quality goals.',
    location: 'Bangalore, India',
    email: 'manivannans2479@gmail.com',
    phone: '+91-7092224966',
    phoneHref: 'tel:+917092224966',
    linkedin: 'https://www.linkedin.com/in/manivannan-settu-5a7247210',
    linkedinDisplay: 'linkedin.com/in/manivannan-settu-5a7247210',
    availability: 'Bangalore, India · Open to Research, QA & RevOps Roles',
  },

  heroImage: {
    src: '/src/assets/images/hero_editorial_desk_1798553496890.jpg',
    alt: 'Minimalist slate desk with an open linen research notebook, fountain pen, and laptop in natural morning light',
  },

  aboutImage: {
    src: '/src/assets/images/about_research_study_1798553496729.jpg',
    alt: 'Bright contemporary architectural glass and limestone atrium with structured geometric columns',
  },

  heroFacts: [
    { label: 'Current Role', value: 'MarketStar · Senior LDR' },
    { label: 'Career Timeline', value: 'Mar 2021 – Present' },
    { label: 'Core Focus', value: 'Research, PE QA & CRM Data' },
    { label: 'Education', value: 'M.Sc. Physics · 76.13%' },
  ],

  summary:
    'Experienced professional with a background as a Research Analyst and Quality Associate, bringing a blend of analytical, research, and quality assurance expertise. As a Research Analyst, skilled in conducting primary and secondary research, delivering accurate market and financial insights to support business strategies. As a Quality Associate, adept at monitoring deliverables, ensuring compliance with standards, and providing feedback to drive continuous improvement. Recognized for strong problem-solving skills, attention to detail, and the ability to translate data into clear, actionable insights that add value to organizational goals.',

  pillars: [
    {
      index: '01',
      title: 'Market & Financial Research',
      description:
        'Conducting primary and secondary research across industry trends, competitor landscapes, and company financials using CapIQ, ZoomInfo, and online intelligence platforms.',
      evidence: 'Finquest & MarketStar',
    },
    {
      index: '02',
      title: 'Quality Assurance & Governance',
      description:
        'Monitoring deliverables against strict organizational standards, identifying errors, reducing rework, and tracking QA performance metrics for continuous improvement.',
      evidence: 'Private Equity & Investment Research QA',
    },
    {
      index: '03',
      title: 'CRM & Lead Intelligence',
      description:
        'Managing Salesforce.com data cleansing, contact-account linking, user permission sets, and multi-platform prospecting to empower BDR, SDR, and marketing teams.',
      evidence: 'Salesforce.com & Daily SLA Operations',
    },
  ] as CapabilityPillar[],

  experience: [
    {
      id: 'marketstar',
      company: 'MarketStar',
      location: 'Bangalore',
      role: 'Senior List Building Executive (LDR)',
      period: "Jul '24 – Present",
      isCurrent: true,
      summary:
        'Driving account and contact research, Salesforce.com data governance, user permission administration, and daily SLA ticket fulfillment across BDR, SDR, and marketing teams.',
      highlights: [
        'Assisting sales representatives with research-related projects for their accounts, contacts, and leads, enhancing their effectiveness and productivity.',
        'Utilizing platforms such as ZoomInfo, Lusha, Hoovers, LinkedIn, Sales Navigator, Apollo.io, & other search engines to gather critical data.',
        'Conducting both primary and secondary research to ensure comprehensive information gathering for various sales initiatives.',
        'Researching required information primarily through online resources, enabling informed decision-making for the sales team.',
        'Creating detailed reports, dashboards, and presentations to provide actionable insights and support strategic planning.',
        'Managing user accounts, profiles, roles, and permission sets to ensure proper access and functionality across systems.',
        'Collaborating closely with BDRs, SDRs, and marketing teams to maintain a clean, complete, and organized marketing database, while reviewing all assigned tickets daily to meet service level agreements.',
        'Conducted thorough research on new target and strategic accounts and contacts using a variety of online tools, effectively broadening the potential client base.',
        'Reviewed and improved data accuracy by checking, deleting, or modifying entries, ensuring the highest levels of data quality.',
        'Leveraged platforms like LinkedIn, Sales Navigator, ZoomInfo, Lusha, and Hoovers.com to enhance lead generation and account management strategies.',
        'Oversaw the data cleansing process for accounts and contacts in Salesforce.com, accurately linking contact and account records to maintain a well-organized and efficient CRM system.',
      ],
      toolsUsed: [
        'Salesforce.com',
        'ZoomInfo',
        'Apollo.io',
        'LinkedIn Sales Navigator',
        'Lusha',
        'Hoovers.com',
      ],
    },
    {
      id: 'finquest',
      company: 'Finquest',
      location: 'Bangalore',
      role: 'Research Analyst (LDR)',
      period: "Jul '22 – Jul '24",
      isCurrent: false,
      summary:
        'Progressed from Market & Competitive Intelligence research using CapIQ and ZoomInfo into Quality Assurance for Private Equity & Investment Research deliverables.',
      subRoles: [
        {
          id: 'finquest-qa',
          title: 'Quality Associate - Private Equity & Investment Research',
          period: '22/03/2023 – 01/07/2024',
          highlights: [
            'Monitored deliverables to ensure compliance with quality standards and organizational guidelines.',
            'Conducted detailed reviews, identified errors, and provided actionable feedback to improve accuracy and efficiency.',
            'Collaborated with cross-functional teams to implement process improvements that reduced rework and improved turnaround time.',
            'Prepared quality reports and tracked performance metrics to support continuous improvement initiatives.',
          ],
        },
        {
          id: 'finquest-ra',
          title: 'Research Analyst - Market & Competitive Intelligence',
          period: 'Started 04/07/2022',
          highlights: [
            'Conducted primary and secondary research using platforms like CapIQ and ZoomInfo to gather market, company, and financial data.',
            'Analyzed industry trends, competitor landscapes, and business performance to generate actionable insights.',
            'Prepared detailed reports, presentations, and dashboards to support management and client decision-making.',
            'Ensured data accuracy and validation while meeting tight deadlines and delivering high-quality research outputs.',
          ],
        },
      ],
      toolsUsed: ['CapIQ', 'ZoomInfo', 'Quality Reporting', 'Dashboards'],
    },
    {
      id: 'demandnxt',
      company: 'Demand NXT Business Services',
      location: 'Bangalore',
      role: 'Market Research Analyst',
      period: "Mar '21 – Jun '22",
      isCurrent: false,
      summary:
        'Coordinated outbound sales data distribution, cross-functional product launch collaboration, email marketing campaigns, and recruitment tracking.',
      highlights: [
        'Led and coordinated outbound sales initiatives by assigning data across various departments and managing daily reports to enhance team performance.',
        'Collaborated effectively with sales, marketing, and product development teams to create and launch successful products and services, driving significant revenue growth.',
        'Executed comprehensive email marketing campaigns aimed at acquiring new customers, overseeing campaign schedules and responses to optimize outreach effectiveness.',
        'Played a pivotal role in the recruitment process for new staff, utilizing strong organizational skills and proficiency in Microsoft Excel, Gmail, and Google Sheets to support team development.',
      ],
      toolsUsed: [
        'MS Excel',
        'Google Sheets',
        'Gmail',
        'Email Marketing',
        'Outbound Coordination',
      ],
    },
  ] as ExperienceItem[],

  skills: [
    {
      id: 'research',
      category: 'Research & Analysis',
      focusLabel: 'Core Specialty',
      description: 'Structured primary and secondary investigation across markets, financials, and target accounts.',
      items: [
        { name: 'Primary & Secondary Research', roles: ['MarketStar', 'Finquest'] },
        { name: 'Financial Analysis', roles: ['Finquest'] },
        { name: 'Market Intelligence', roles: ['Finquest', 'Demand NXT'] },
        { name: 'Competitor Landscape Analysis', roles: ['Finquest'] },
        { name: 'Strategic Account Research', roles: ['MarketStar'] },
      ],
    },
    {
      id: 'tools',
      category: 'Tools & Platforms',
      focusLabel: 'Daily Stack',
      description: 'Enterprise intelligence, prospecting, CRM, and spreadsheet tools used in day-to-day workflows.',
      items: [
        { name: 'Salesforce.com', roles: ['MarketStar'] },
        { name: 'CapIQ', roles: ['Finquest'] },
        { name: 'ZoomInfo', roles: ['MarketStar', 'Finquest'] },
        { name: 'Apollo.io', roles: ['MarketStar'] },
        { name: 'LinkedIn Sales Navigator', roles: ['MarketStar'] },
        { name: 'Lusha', roles: ['MarketStar'] },
        { name: 'Hoovers.com', roles: ['MarketStar'] },
        { name: 'Zoho CRM' },
        { name: 'MS Excel & Office Suite', roles: ['Demand NXT'] },
        { name: 'Google Sheets & Gmail', roles: ['Demand NXT'] },
      ],
    },
    {
      id: 'qa',
      category: 'Quality Assurance',
      focusLabel: 'Process Excellence',
      description: 'Compliance monitoring, error detection, rework reduction, and SLA execution.',
      items: [
        { name: 'Deliverable & Process Monitoring', roles: ['Finquest'] },
        { name: 'Compliance Checks', roles: ['Finquest'] },
        { name: 'Actionable Feedback & Tracking', roles: ['Finquest'] },
        { name: 'Rework Reduction & Turnaround', roles: ['Finquest'] },
        { name: 'SLA Ticket Review', roles: ['MarketStar'] },
      ],
    },
    {
      id: 'data',
      category: 'Data & CRM Management',
      focusLabel: 'Governance',
      description: 'Maintaining accurate, linked CRM records, system permissions, and executive reporting.',
      items: [
        { name: 'Data Validation & Cleansing', roles: ['MarketStar', 'Finquest'] },
        { name: 'CRM Account-Contact Linking', roles: ['MarketStar'] },
        { name: 'User Profiles, Roles & Permissions', roles: ['MarketStar'] },
        { name: 'Dashboards & Reporting', roles: ['MarketStar', 'Finquest'] },
        { name: 'Presentation of Insights', roles: ['MarketStar', 'Finquest'] },
      ],
    },
    {
      id: 'collaboration',
      category: 'Communication & Collaboration',
      focusLabel: 'Cross-Functional',
      description: 'Partnering across revenue, product, and hiring teams with clear documentation and outreach.',
      items: [
        { name: 'Stakeholder Communication', roles: ['MarketStar', 'Finquest'] },
        { name: 'BDR, SDR & Marketing Alignment', roles: ['MarketStar', 'Demand NXT'] },
        { name: 'Cross-Team Coordination', roles: ['MarketStar', 'Finquest', 'Demand NXT'] },
        { name: 'Email Campaign Execution', roles: ['Demand NXT'] },
        { name: 'Recruitment Support', roles: ['Demand NXT'] },
      ],
    },
    {
      id: 'problem-solving',
      category: 'Problem-Solving',
      focusLabel: 'Execution',
      description: 'Identifying gaps under tight timelines and driving sustained operational accuracy.',
      items: [
        { name: 'Data & Process Gap Identification', roles: ['MarketStar', 'Finquest'] },
        { name: 'Process Improvement Proposals', roles: ['Finquest'] },
        { name: 'Deadline-Driven Accuracy', roles: ['Finquest', 'MarketStar'] },
        { name: 'Continuous Improvement Initiatives', roles: ['Finquest'] },
      ],
    },
  ] as SkillGroup[],

  education: [
    {
      degree: 'Master of Science in Physics',
      institution: 'Bharathiar University',
      year: '2017',
      score: '76.13%',
    },
  ] as EducationItem[],

  languages: ['English', 'Tamil', 'Kannada'],
};
