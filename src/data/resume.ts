/**
 * First calendar day counted toward “years of experience” (updates automatically).
 * Change to e.g. `"2018-11-15"` if you want to include earlier roles (e.g. TCS).
 */
export const careerStartedAt = "2022-07-01"

/** PDF lives in `public/` — served at this URL */
export const resumeDownload = {
  url: "/SakshiSingh_Resume_SE.pdf",
  fileName: "SakshiSingh_Resume_SE.pdf",
} as const

export const profile = {
  name: "Sakshi Singh",
  title: "Software Engineer",
  tagline: "React · TypeScript · FinTech",
  location: "Noida, India",
  phone: "+91 8795381488",
  email: "sakshi_s@myyahoo.com",
  linkedIn: "https://www.linkedin.com/in/sakshis01",
  /** Add your GitHub URL when ready */
  github: "https://github.com/sakshi-singh-work",
  /** Hero intro: `{summaryHead}{yearsDecimal} years{summaryTail}`. About uses spaced years+months instead. */
  summaryHead: "Software Engineer with ",
  summaryTail:
    " of experience, specializing in React. I build user-friendly interfaces and seamless experiences with TypeScript, JavaScript, and Agile delivery—focused on clean code, collaboration, and scalable products.",
  summaryTemplate:
    "Software Engineer with {totalExp} years of professional experience, including {reactExp} years specializing in React development. I build user-friendly interfaces and seamless experiences using TypeScript, JavaScript, and Agile delivery practices—focused on clean code, collaboration, performance, and scalable product engineering.",
}

export const skills = [
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "React",
  "Redux Toolkit",
  "Apollo Client / GraphQL",
  "React Router",
  "React Hook Form",
  "TanStack Table",
  "React Query",
  "Yup",
  "Styled Components",
  "Tailwind CSS",
  "SASS",
  "Jest",
  "React Testing Library",
  "Playwright",
  "Accessibility",
  "Splunk",
  "Wavefront",
  "Jest",
  "React Testing Library",
  "Cross-browser compatibility",
]

export type ExperienceItem = {
  role: string
  company: string
  location: string
  period: string
  project?: string
  bullets: string[]
}

export const experience: ExperienceItem[] = [
  {
    role: "Engineering Lead",
    company: "Persistent Systems",
    location: "Noida",
    period: "Aug 2024 – Present",
    project: "Intuit QuickBooks Online",
    bullets: [
      "Led end-to-end delivery of matching workflow modernization in QuickBooks, migrating a legacy Dojo application to React and TypeScript, reducing frontend development cycle time and improving performance for 1.5M+ users.",
      "Worked as a frontend developer to deliver the AI-driven Requests feature, collaborating across product managers, three engineering teams, UX, and data stakeholders.",
      "Streamlined voice-of-customer processes by engaging directly with 100+ users and converting insights into a prioritized engineering backlog to improve usability, accessibility, and product experience.",
      "Improved Advanced Match page performance by ~3s in the performance environment and fixed amount, multicurrency, deposit, search/filter, and acceptTransaction issues while persisting date-filter state.",
      "Resolved P1 production issues where closing-date password prompts blocked transaction matching and shipped a modal flow to help users complete reconciliation without interruption.",
      "Fixed rule creation failures, split-line tax issues, rule condition persistence defects, and tooltip bugs; also shipped Explanations V3 updates for contextual 'Add Vendor' visibility.",
      "Migrated core banking and rules UI interactions to Basilisk to improve FCI and strengthen reliability of AI-assisted matching and categorization flows.",
      "Used Wavefront and Splunk to monitor real-user journeys, improve incident triage, and guide quality and accessibility fixes across screen readers, VoiceOver, and complex table interactions.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Coditas Solutions LLP",
    location: "Pune",
    period: "Jul 2022 – Aug 2024",
    bullets: [
      "Built and maintained responsive web apps with React, Redux, and TypeScript.",
      "Routing with React Router performance work including debouncing, pagination, and infinite scroll to reduce load and improve perceived speed.",
      "GraphQL integrations with efficient data fetching and caching patterns.",
      "Partnered with UI/UX in Agile rituals (JIRA, ProofHub) for delivery and communication.",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "Tata Consultancy Services",
    location: "Noida",
    period: "Nov 2018 – Mar 2020",
    project: "QANTAS airline",
    bullets: [
      "Developed SQL queries for data extraction and reporting with a focus on scalability and efficiency.",
    ],
  },
]

export type ProjectCard = {
  title: string
  description: string
  highlights: string[]
  tags: string[]
}

export const projects: ProjectCard[] = [
  {
    title: "QuickBooks Online — matching & categorization",
    description:
      "Product engineering on accounting workflows: smarter matching suggestions, resilient categorization UX, and production stability.",
    highlights: [
      "Guided reconciliation UX for bank feed lines and suggested matches.",
      "Stronger validation and empty/error states for categorization flows.",
      "Wavefront + Splunk for monitoring and faster root-cause analysis.",
    ],
    tags: ["React", "TypeScript", "FinTech", "Observability"],
  },
  {
    title: "Impetus — warehouse management",
    description:
      "End-to-end warehouse workflows with complex tables and dependable data layers.",
    highlights: [
      "Dynamic columns driven by vendor lists using TanStack Table.",
      "React Query for server state React Hook Form for validation-heavy forms.",
      "Styled Components for cohesive, reusable UI.",
    ],
    tags: ["React Query", "TanStack Table", "Styled Components"],
  },
  {
    title: "Codylitics — auth & GraphQL",
    description:
      "Secure sessions and GraphQL-first API integration with polished SASS UI.",
    highlights: [
      "Refresh-token auth flow and GraphQL interceptor to reduce forced logouts.",
      "Apollo Client patterns for efficient calls and fewer redundant round trips.",
      "SASS-based component styling for consistent interaction design.",
    ],
    tags: ["Apollo GraphQL", "SASS", "Security"],
  },
  {
    title: "Design system habits (cross-project)",
    description:
      "Reusable patterns I apply across products: accessible forms, table density modes, and predictable loading skeletons.",
    highlights: [
      "RTL + Jest coverage for critical flows.",
      "Performance budgets for large datasets (virtualization where needed).",
      "Design tokens + modular CSS for maintainable theming.",
    ],
    tags: ["Jest", "RTL", "Accessibility"],
  },
]

export const education = [
  {
    degree: "MCA",
    school: "GCET",
    year: "2022",
    detail: "CGPA: 8.34",
  },
  {
    degree: "BCA",
    school: "BBDU",
    year: "2018",
    detail: "CGPA: 8.5",
  },
  {
    degree: "Intermediate",
    school: "Lucknow Public School",
    year: "2015",
    detail: "Marks: 70.2%",
  },
  {
    degree: "High School",
    school: "Lucknow Public School",
    year: "2013",
    detail: "CGPA: 8.4",
  },
]
