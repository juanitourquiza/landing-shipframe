import { PagesContent } from './content.model';
import { SITE } from '../site.config';

export const PAGES_EN: PagesContent = {
  copy: 'Copy',
  copied: 'Copied!',
  quickstart: {
    seo: {
      title: 'ShipFrame Quickstart — Install and Run Your First AI Workflow in 5 Minutes',
      description:
        'Install ShipFrame with Homebrew, npx or curl, connect Claude Code, Codex CLI, OpenCode or any AGENTS.md-compatible agent, and run your first three prompts: plan an issue, implement a task and review your changes.',
      keywords:
        'ShipFrame quickstart, install ShipFrame, npx shipframe, Claude Code skills, Codex CLI skills, AGENTS.md, AI coding workflow tutorial',
      ogAlt: 'ShipFrame quickstart — install, connect your agent and run your first prompts',
    },
    eyebrow: 'Quickstart',
    title: 'From install to your first reviewed change in about 5 minutes',
    subtitle:
      'Install the toolkit, connect the agent you already use, then try three prompts that cover planning, implementation and review.',
    duration: 'About 5 minutes · macOS, Linux or Windows · no account required',
    steps: [
      {
        title: 'Install ShipFrame',
        desc: 'Pick one installer. Homebrew and npm are the quickest; the curl script works on any macOS or Linux shell. On Windows, run npx from PowerShell with Git for Windows installed (or use WSL).',
        code: 'brew tap juanitourquiza/shipframe\nbrew install shipframe\n\n# or, without Homebrew\nnpx shipframe install --claude',
      },
      {
        title: 'Connect your agent',
        desc: 'Choose the target for the agent you use. --agents installs to ~/.agents/skills for tools that read AGENTS.md or Agent Skills (Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline).',
        code: 'shipframe install --claude     # Claude Code\nshipframe install --codex      # Codex CLI\nshipframe install --opencode   # OpenCode\nshipframe install --agents     # AGENTS.md-compatible agents',
        hint: 'Every host, including the Hermes, Herdr and ChatGPT plugins, is covered on the agents page.',
      },
      {
        title: 'Check the install',
        desc: 'Confirm the version and run the doctor before your first prompt; it checks the installation and reports what it finds.',
        code: 'shipframe --version\nshipframe install --doctor',
      },
    ],
    promptsTitle: 'Your first three prompts',
    promptsIntro:
      'Open your agent inside a Git repository and ask in plain language. ShipFrame routes each request to the matching workflow skill.',
    promptSkillLabel: 'Workflow',
    promptExpectLabel: 'What to expect',
    prompts: [
      {
        prompt: 'Plan this issue: #42',
        skill: 'plan-expert',
        expect:
          'An ordered list of subtasks with the files involved, acceptance criteria, what is out of scope and a definition of done — before any code is written.',
      },
      {
        prompt: 'Implement task #12',
        skill: 'implement-task',
        expect:
          'The agent reads project context, changes only the planned files, runs your verification commands and prepares a commit plus a draft PR/MR description.',
      },
      {
        prompt: 'Review my changes',
        skill: 'code-review',
        expect:
          'Findings grouped by severity with file references across quality, structure, security, performance and test coverage, ending in a clear verdict.',
      },
    ],
    trackersTitle: 'Works with your tracker',
    trackersDesc:
      'Workflows are tracker-agnostic. GitHub Issues is the default; GitLab, Jira, Linear and ClickUp are optional integrations, and none of them is required.',
    updateTitle: 'Stay up to date',
    updateDesc:
      'Upgrade in place with the CLI, or with Homebrew if you installed it that way. Stable releases are tagged vX.Y.Z on GitHub.',
    updateCode: 'shipframe upgrade\n# Homebrew installs\nbrew upgrade shipframe',
    next: {
      title: 'Next steps',
      links: [
        { label: 'Set up your specific agent', href: '/agents/' },
        { label: 'See how ShipFrame fits with spec tools', href: '/compare/' },
        { label: 'Back to the overview', href: '/' },
      ],
      repo: 'Read the full README on GitHub',
    },
  },
  agents: {
    seo: {
      title: 'ShipFrame for Claude Code, Codex CLI, OpenCode, Cursor, Gemini CLI & more',
      description:
        'Install ShipFrame workflows per agent: Claude Code, Codex CLI, OpenCode, Hermes Agent, Herdr, the ChatGPT/Codex plugin, and AGENTS.md-compatible agents such as Cursor, Gemini CLI, GitHub Copilot, Windsurf and Cline via --agents.',
      keywords:
        'ShipFrame agents, Claude Code skills, Codex CLI skills, OpenCode skills, Hermes Agent plugin, Herdr plugin, AGENTS.md, Agent Skills, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline',
      ogAlt: 'ShipFrame install guide for every supported AI coding agent',
    },
    eyebrow: 'Supported agents',
    title: 'One toolkit, installed the way each agent expects',
    subtitle:
      'ShipFrame uses each host’s native discovery — plugins, skill pickers or AGENTS.md — so workflows feel built in instead of bolted on.',
    hostsTitle: 'Install per agent',
    installLabel: 'Install',
    usageLabel: 'Run a workflow',
    hosts: [
      {
        id: 'claude',
        name: 'Claude Code',
        summary: 'Plugin-managed skills, agents and hooks under the shipframe namespace.',
        code: 'shipframe install --claude',
        usage: '/shipframe:code-review',
      },
      {
        id: 'codex',
        name: 'Codex CLI',
        summary:
          'Skills appear in the /skills picker and a routing table is added to AGENTS.md; your config.toml stays yours. Native subagent roles are opt-in.',
        code: 'shipframe install --codex\n# optional native roles\nshipframe install --codex --codex-agents',
        usage: '/skills → $code-review',
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        summary:
          'Skills load through OpenCode’s native skill tool; converted agents inherit your global/default model unless you override it.',
        code: 'shipframe install --opencode',
        usage: 'OpenCode skill tool → code-review',
      },
      {
        id: 'hermes',
        name: 'Hermes Agent',
        summary: 'A native plugin that registers read-only shipframe:<skill> entries.',
        code: 'hermes plugins install shipframe\n# repository fallback\nhermes plugins install juanitourquiza/shipframe',
        usage: 'shipframe:code-review',
        docs: { label: 'Hermes setup in the README', href: `${SITE.repo}#hermes-agent` },
      },
      {
        id: 'herdr',
        name: 'Herdr',
        summary: 'A separate local workflow plugin for Herdr workspaces and panes.',
        code: 'herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes',
        usage: 'Herdr workspace/pane workflow surface',
        docs: {
          label: 'Herdr plugin in the README',
          href: `${SITE.repo}#herdr-local-workflow-plugin`,
        },
      },
      {
        id: 'chatgpt',
        name: 'ChatGPT/Codex plugin',
        summary: 'The public plugin packages 24 curated workflows — nothing to install locally.',
        code: SITE.plugin,
        usage: 'Open the plugin in ChatGPT',
      },
    ],
    agentsMd: {
      title: 'AGENTS.md-compatible agents',
      desc: 'The generic --agents target installs ShipFrame skills to ~/.agents/skills for agents that read AGENTS.md or the Agent Skills format.',
      code: 'shipframe install --agents\n# or without Homebrew\nnpx shipframe install --agents',
      toolsLabel: 'Examples',
      tools: ['Cursor', 'Gemini CLI', 'GitHub Copilot', 'Windsurf', 'Cline'],
      note: 'How skills are discovered depends on each tool’s AGENTS.md / Agent Skills support — check your tool’s documentation for where it looks for skills.',
    },
    allTitle: 'Several agents on one machine?',
    allDesc:
      'Run the installer once per target, or use --all. The doctor validates the result, and ShipFrame-managed files can be repaired or uninstalled at any time.',
    allCode: 'shipframe install --all\nshipframe install --doctor',
    next: {
      title: 'Next steps',
      links: [
        { label: 'Run your first prompts in the quickstart', href: '/quickstart/' },
        { label: 'Compare ShipFrame with spec tools', href: '/compare/' },
        { label: 'Back to the overview', href: '/' },
      ],
      repo: 'Read the install docs on GitHub',
    },
  },
  compare: {
    seo: {
      title: 'ShipFrame vs GitHub Spec Kit vs OpenSpec vs Prompt Collections — How They Fit',
      description:
        'A fair comparison of ShipFrame, GitHub Spec Kit, OpenSpec and loose prompt or skill collections: what each focuses on, where they overlap and how to combine spec-driven tools with a delivery workflow.',
      keywords:
        'ShipFrame vs Spec Kit, ShipFrame vs OpenSpec, spec-driven development, GitHub Spec Kit, OpenSpec, AI coding workflow comparison, prompt collections, Agent Skills',
      ogAlt: 'How ShipFrame, GitHub Spec Kit, OpenSpec and prompt collections fit together',
    },
    eyebrow: 'Compare',
    title: 'How ShipFrame fits with spec tools and prompt collections',
    subtitle:
      'These projects solve different parts of AI-assisted development. Most teams combine them rather than pick just one.',
    intro:
      'Spec-driven tools help you agree on what to build. Prompt and skill collections give you reusable building blocks. ShipFrame focuses on the delivery lifecycle around a change — context, planning, implementation, verification, review and release evidence — across the agents you already use.',
    tableCaption: 'Focus areas at a glance, based on each project’s public description',
    aspectLabel: 'Aspect',
    tools: [
      { name: 'ShipFrame' },
      { name: 'GitHub Spec Kit', href: 'https://github.com/github/spec-kit' },
      { name: 'OpenSpec', href: 'https://github.com/Fission-AI/OpenSpec' },
      { name: 'Prompt / skill collections' },
    ],
    rows: [
      {
        aspect: 'Primary focus',
        values: [
          'End-to-end delivery workflow: plan, implement, verify, review, release evidence, PR/MR',
          'Spec-driven development: turning intent into specifications, plans and tasks',
          'Spec-driven development: agreeing on change proposals and specs before code',
          'Reusable prompts or individual skills you assemble yourself',
        ],
      },
      {
        aspect: 'Main artifacts',
        values: [
          'Plans, verified changes, review findings, release evidence, draft PRs/MRs',
          'Specification and planning documents in the repository',
          'Specs and change proposals in the repository',
          'Prompt or skill files',
        ],
      },
      {
        aspect: 'Verification & release proof',
        values: [
          'Built-in workflows (proof-runner, release-checklist, deploy-evidence)',
          'Outside its core focus — see the project docs',
          'Outside its core focus — see the project docs',
          'Depends on what you collect',
        ],
      },
      {
        aspect: 'Agent support',
        values: [
          'Claude Code, Codex CLI, OpenCode, Hermes, Herdr, ChatGPT plugin, AGENTS.md-compatible agents',
          'Several AI coding agents — see the project docs',
          'Several AI coding assistants — see the project docs',
          'Varies per collection',
        ],
      },
      {
        aspect: 'License',
        values: ['MIT', 'Open source — see repository', 'Open source — see repository', 'Varies'],
      },
    ],
    fitTitle: 'How they fit together',
    fit: [
      {
        title: 'Spec first, then deliver',
        desc: 'Use Spec Kit or OpenSpec to agree on the specification, then let ShipFrame’s plan-expert, implement-task and code-review carry that spec through verification and review.',
      },
      {
        title: 'Collections as inputs',
        desc: 'Keep prompts and skills you already like. ShipFrame installs alongside them through each agent’s native discovery and does not lock you in.',
      },
      {
        title: 'Proof as the common bar',
        desc: 'Whatever produced the plan, ShipFrame’s proof-runner and deploy-evidence keep “done” tied to commands that actually passed.',
      },
    ],
    disclaimer:
      'Descriptions of other projects are intentionally high-level and based on their public documentation. Features change quickly — check each project’s repository for its current scope.',
    next: {
      title: 'Next steps',
      links: [
        { label: 'Try ShipFrame in 5 minutes', href: '/quickstart/' },
        { label: 'Install for your agent', href: '/agents/' },
        { label: 'Back to the overview', href: '/' },
      ],
      repo: 'Explore ShipFrame on GitHub',
    },
  },
};
