// English interface strings, in a formal register. Project text lives in
// content/projects/*/en.md.
export default {
  meta: {
    title: 'Muhammad Nabil Rinaldi | AI Fullstack Engineer',
    description:
      'Portfolio of Muhammad Nabil Rinaldi, AI fullstack engineer: a database MCP server that an AI cannot misuse, a measured security gateway for AI agents’ tools, an agent evaluation harness, end-to-end tracing of agent requests, and an agent pipeline that ran unattended for eleven weeks.',
  },
  nav: {
    label: 'Main',
    skip: 'Skip to content',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    language: 'Language',
  },
  about: {
    heading: 'About',
    name: 'Muhammad Nabil Rinaldi',
    role: 'AI Fullstack Engineer',
    lead: 'I am Nabil, an AI fullstack engineer. I build AI systems that can be trusted, and I show the evidence that they work, including where they don’t.',
    experience:
      'I studied economics and started in data analysis, then moved to frontend and full-stack development. I began learning AI in August 2025, on my first day as a frontend developer at a tech startup, and since January 2026 I have owned product and engineering for AI integrations at an AI software startup.',
    why: 'I love to build things, and that is why I became an AI engineer: I like to make something work, then show that it does.',
    facts: {
      skills: {
        label: 'What I work with',
        text: 'MCP servers · agent evaluation (Inspect AI) · AI agents (PydanticAI) · retrieval (RAG) over my own data, with SQL and vector search (pgvector), behind MCP tools · prompt-injection defence · OpenTelemetry tracing · Python and FastAPI · Vue 3 and TypeScript · product thinking: user workflows and specs.',
      },
      location: { label: 'Based in', text: 'Jakarta, Indonesia. Open to remote work and to relocating.' },
      languages: { label: 'Languages', text: 'Indonesian (native), English (IELTS 7.5) and Japanese (N4 level).' },
      seeking: { label: 'Looking for', text: 'AI engineering roles, full-time or contract, with one month’s notice.' },
    },
    proofHeading: 'What I can show',
    proof: {
      'mcp-backbone':
        '29 of 30 database questions answered correctly by an AI through my database server, under strict grading.',
      'mcp-security-gateway':
        'With my gateway’s screening on, planted attacks on a test agent that obeys anything it reads fell from 12 of 12 taking effect to 5 of 12.',
      pitstop: 'An agent pipeline that ran unattended for about eleven weeks, on synthetic advertising data.',
      yosan:
        'In a money assistant I am still building, an offline test of 32 questions asked three times each, on the model it used then, got 81 of 81 checkable answers right, and all 96 cited only entries the tools returned. Synthetic data.',
    },
  },
  approach: {
    heading: 'How I think about AI',
    motto: 'AI proposes, code decides.',
    lines: {
      strong: 'AI is strong at reading messy text, drafting, and choosing what to look up.',
      weak: 'It is weak at exact numbers, at knowing when it is wrong, and at resisting instructions hidden in what it reads.',
      rule: 'So I let AI propose and let code decide: code checks the query, reads the amount, screens the input and checks the answer against its sources.',
      codeFirst:
        'And I know where AI is not needed at all. In Yosan, rules read the amount, a question in another language is refused before any model runs, a router in code answers advice, secrets and off-topic questions with a fixed reply, a repeated question on unchanged data is answered from a cache, and four fixed graders check every answer, so the model runs only where code cannot do the job.',
      measure: 'Then I measure it, and I publish where it falls short as well as where it works.',
    },
    workflow: {
      line: 'I also design the experience around the AI. I start from the person’s workflow, then plan what the AI asks, what the person confirms, what it refuses, and what happens when it is wrong.',
      examples: {
        yosan:
          'Nothing is saved until the person confirms it, a panel says what Yosan answers and what it refuses, and a message that looks like a card number is refused and never stored.',
        pitstop:
          'Suggestions stay suggestions: nothing is applied to the account automatically, and “Why this?” traces each section from draft to critique to the approved text.',
        juku: 'Learners can see every note the AI keeps about them, with its evidence, and remove it or mark it wrong.',
      },
    },
    partsHeading: 'An AI feature is more than a prompt. These are the parts, and I have built and tested each one.',
    parts: {
      'mcp-backbone': {
        part: 'What the AI can reach',
        line: 'An AI can write a query that changes data. Only single read-only queries are allowed, and the database login cannot write, so even a flaw in the checks could not change anything.',
      },
      'mcp-security-gateway': {
        part: 'Who may use which tool',
        line: 'Text a tool returns can carry instructions an AI will follow. The gateway checks who may call each tool, records every call and screens what comes back. It catches about half of the attacks it has not seen before, and says so.',
      },
      'agent-eval-harness': {
        part: 'Does it still work',
        line: 'An AI’s quality can slip after a change without anyone noticing. The harness scores it on fixed tasks and fails the build when the drop is bigger than ordinary variation between runs. Its page draws the whole loop.',
      },
      'agent-observability': {
        part: 'What happened, and what it cost',
        line: 'An AI run is hard to see into. One trace follows a request through every system it touches, with the time and cost of each step.',
      },
      pitstop: {
        part: 'An agent system in operation',
        line: 'A model can sound sure on weak evidence. A separate critic agent checks each report section for weak evidence and overconfident claims, and sends it back when it falls short.',
      },
      yosan: {
        part: 'A product on top',
        line: 'A model can get numbers wrong. Rules, not a model, read the amounts. Answers come from retrieval over the person’s own data: SQL over their entries and vector search over the help pages, behind MCP tools, and a check confirms that every cited entry came from those tools.',
      },
      'systems-monitoring': {
        part: 'Keeping it running',
        line: 'Problems happen when no one is watching. Alerts reach a phone with a runbook; it has run on the server since 6 November 2026.',
      },
    },
  },
  featured: { label: 'Featured', draft: 'Draft, not published' },
  stages: {
    start: 'Start here',
    finished: 'More finished work',
    progress: 'In progress and planned',
  },
  categories: {
    portfolio: 'Portfolio projects',
    opensource: 'Open-source contributions',
    other: 'Other work',
  },
  status: {
    live: 'Live',
    ci: 'CI',
    archived: 'Archived',
    wip: 'In progress',
    proposed: 'Proposed',
    review: 'In review',
  },
  projectsPage: {
    heading: 'All projects',
    lead: 'Each project links to its source code and to the evidence behind its claims.',
  },
  project: {
    back: 'All projects',
    notFound: 'This project could not be found.',
    stack: 'Stack',
    status: 'Status',
    screenshots: 'A guided tour',
    key: 'Key',
    links: 'Links',
    loadFailed: 'This page’s write-up didn’t load, perhaps because the site was updated after you opened it.',
    reload: 'Reload the page',
  },
  contact: {
    heading: 'Contact',
    text: 'I welcome enquiries about any of this work. Each repository documents the details, and the case study presents the evidence.',
    links: { github: 'GitHub', email: 'Email', linkedin: 'LinkedIn', cv: 'CV (PDF)' },
  },
  notFound: {
    heading: 'Page not found',
    text: 'The address may be mistyped, or the page may have moved.',
    home: 'Return home',
  },
}
