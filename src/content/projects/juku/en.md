---
title: "Juku: an agent crew that coaches learners of Japanese"
pitch: "A Japanese-learning app for Indonesian adults, where an AI tutor chats with the learner and other AI agents write their weekly reports."
summary: A learning platform for Indonesian adults preparing for the JLPT, run by a small crew of AI agents behind this portfolio’s MCP security gateway.
category: portfolio
order: 6
status: wip
stack: Python · FastAPI · Postgres · MCP
coverAlt: "Illustration: four name cards, each with a large kanji and a name (栞 Shiori, with a red bookmark ribbon; 稽 Keiko; 日 Nikki; 正 Tadashi), under the word “Juku”, with the caption “JLPT N5 → N2” and “Agents” spelled out below."
links:
  - { label: Repository, href: "https://github.com/NabilRobert/juku-agents-ai", primary: true }
screenshots:
  - src: stack.svg
    alt: "Architecture diagram. The learner’s phone shows a light web page served by the Juku app (Python and FastAPI), which holds Shiori, the chat, and the weekly reports by Keiko, Nikki and Tadashi, and calls an AI model through one provider. Every tool call goes through mcp-security-gateway to Juku’s own MCP server, which reads the dictionaries and one learner’s progress and memory. MCP-backbone, drawn dashed, has a read-only login on the dictionaries that is not yet wired in. Traces can go to agent-observability, and the evaluations use agent-eval-harness."
    caption: "How Juku fits together"
    description: "Learners use Juku from a phone, through a light web page served by a small Python app. Inside the app are the two kinds of agent work: Shiori, who answers questions in a chat, and the weekly reports written by Keiko, Nikki and Tadashi. Whenever an agent needs facts, it calls a tool, and every tool call passes through the security gateway, where each agent has its own key and its own list of allowed tools. Behind the gateway is Juku’s own MCP server. Its tools answer questions from open dictionaries and read each learner’s progress and memory, and it is built so that a session can only ever see one learner: no tool even takes a learner’s ID. It is read-only, apart from one queue for plan requests. MCP-backbone has a read-only login prepared on the same dictionaries, but Juku does not call it yet. The rest of the portfolio supplies the tracing, when it is switched on, and the quality measurement."
    terms:
      - { term: "MCP server", meaning: "A service that offers tools to AI agents through the Model Context Protocol, an open standard." }
      - { term: "mcp-security-gateway", meaning: "This portfolio’s gateway: it checks each agent’s key, allows only the tools on that agent’s list, screens tool outputs for injected instructions, and records every call." }
      - { term: "MCP-backbone", meaning: "This portfolio’s read-only database server. It has a login prepared on Juku’s dictionaries, but is not yet part of Juku’s path." }
      - { term: "Juku’s MCP server", meaning: "A server for the dictionaries and learner data, opened with a short-lived signed token for one learner and one purpose, so a session can never reach another learner’s data." }
      - { term: "JMdict, KANJIDIC2, Tatoeba", meaning: "Open data sets: a Japanese dictionary, a kanji dictionary and a collection of example sentences." }
      - { term: "Read-only", meaning: "Tools can look at data but cannot change it." }
  - src: weekly.svg
    alt: "Flow diagram of the weekly report. Facts are computed in code; Keiko plans the week from the code’s candidates; Tadashi checks the plan; Nikki writes the report in Indonesian; Tadashi checks the report; code re-checks every number, word and citation and decides; the report is published to the learner. A check that finds issues sends the work back for revision, at most twice; if it still fails, a facts-only report is published instead."
    caption: "The weekly report"
    description: "Each week, for each learner, code first works out the facts: progress, recent mistakes and the words worth studying next. Keiko, the planner, chooses the week’s study from those candidates, and Tadashi, the critic, checks the plan against exactly what Keiko was given. Nikki then writes the report in Indonesian, and Tadashi checks it in the same way. If Tadashi finds a serious problem, the work goes back for revision, at most twice. Finally, code itself re-checks every number, word and citation and decides whether the report goes out, so a mistake the critic misses still cannot reach the learner. If a report keeps failing, the learner receives a plain report of the facts instead. This is Pitstop’s pattern, applied to learning."
    terms:
      - { term: "Facts", meaning: "Figures computed by code from the learner’s activity, never by an AI model, because models are unreliable at arithmetic over tables." }
      - { term: "Candidates", meaning: "The words and practice items that code proposes for the week. Keiko may only choose among them." }
      - { term: "Critic", meaning: "An agent whose only job is to find problems in another agent’s work: here, Tadashi." }
      - { term: "Serious problem", meaning: "An issue the critic rates as high severity, such as a figure that is not in the facts. Smaller issues are noted but do not block the report." }
      - { term: "Code decides", meaning: "The final approval is ordinary code with tests, not an AI model’s judgement." }
      - { term: "Facts-only report", meaning: "A plain report built from a template, used when the agents’ version keeps failing. Each one is recorded as a fallback." }
  - src: memory.svg
    alt: "Flow diagram of memory. An agent proposes a note with the learner’s activity that backs it up; code checks that it is about learning, that the evidence is this learner’s, and that the evidence really shows it. If not, it is rejected and counted; if so, it is stored as a note. The learner sees every note with its evidence and can remove it or mark it wrong. Each night, a note lapses once its evidence is over 30 days old and has not recurred."
    caption: "Memory the learner can see"
    description: "Juku’s agents can remember things about a learner, such as a grammar point they keep getting wrong, but they cannot simply write it down. An agent can only propose a note, together with the records of the learner’s activity that support it. Code then checks the note: it must be about learning, the evidence must belong to this learner, and the evidence must really show the pattern. Notes that fail are rejected, and the rejections are counted. Notes that pass are stored, and the learner can see every one, with its evidence, and remove it or mark it wrong. Each night, a note fades once its evidence is more than 30 days old and the pattern has not come back."
    terms:
      - { term: "Note", meaning: "Something an agent remembers about a learner, stored with the evidence for it." }
      - { term: "Evidence", meaning: "The learner’s own activity records that show the pattern, such as answers to past exercises." }
      - { term: "About learning", meaning: "Only notes about learning are allowed; anything else about a person is refused." }
      - { term: "Lapses", meaning: "The note is removed once its evidence is old and the pattern has not recurred, so memory does not keep outdated claims." }
      - { term: "Counted", meaning: "Rejected proposals, learners’ corrections and outdated claims are all measured, to show how reliable the memory is." }
---

A learning platform for Indonesian adults studying for the Japanese-Language Proficiency Test (JLPT), from level N5 to N2. *Juku* (塾) is the Japanese word for a cram school, where staff coach students towards an exam; here the staff is a small crew of AI agents, each named with a pun on its job.

It follows Pitstop's pattern, this time for learning Japanese: code computes each learner's progress, a small team of agents plans the week and writes a report in Indonesian, and a critic checks every number and word against the data before code decides whether it is approved.

- **The crew:**
  - **Shiori** (栞, a bookmark: it keeps your place): the lead, and the keeper of each learner's memory.
  - **Keiko** (稽古, practice): plans each week.
  - **Nikki** (日記, a diary): writes the weekly report.
  - **Tadashi** (正しい, correct): the critic.
- **Memory the learner can see:** what Shiori remembers about each learner is structured and backed by evidence, and learners can see it and remove any of it.
- **Built on the rest of this portfolio:** all knowledge of Japanese comes from OpenJLPT, an open dataset linking JLPT words to JMdict, kanji, grammar points and Tatoeba examples, reached only through Juku’s own MCP tools, behind the MCP security gateway. MCP-backbone has its own read-only login on the same dictionary, not yet wired in. The evaluation harness measures quality, and the app can send its traces to agent-observability.
- **Checked from the start:** most evaluations were written before the agents, and every guardrail is code with its own test.
- **Status:** built, and run locally: I used it myself on my own machine from 5 to 11 November 2026, with real chat at a capped cost. That local mode has an owner role, and an encrypted backup that is checked by restoring it. It also has a warm theme, an English switch for the interface, and a curriculum from N5 to N2 with a lesson for each day and a placement test. In the third paid evaluation run (5 November 2026, $0.89), Shiori’s memory passed its 90% launch gate for the first time (93.3%), chat passed again (95%), and the safety checks against a real model held 12 of 12. The weekly pipeline published 19 of 20 reports but missed its gate, which needs all 20. Building paused on 9 November; it is not deployed publicly, and a server deployment comes later. It will then have its first outside users: a study group of Indonesian learners.
