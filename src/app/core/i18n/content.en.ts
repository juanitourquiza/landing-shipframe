import { Content } from './content.model';
import { PAGES_EN } from './pages.en';

export const EN: Content = {
  seo: {
    title: 'ShipFrame — AI Coding Workflows for Teams that Plan, Prove & Ship',
    description:
      'ShipFrame is an open-source AI coding workflow toolkit for Claude Code, Codex CLI, ChatGPT/Codex plugin, OpenCode and Hermes Agent. Turn natural-language requests into a repeatable lifecycle: plan, implement, verify, review and ship with real release evidence, with optional version-compatible live library documentation.',
    keywords:
      'AI coding workflow, Claude Code, Codex CLI, ChatGPT plugin, OpenCode, Hermes Agent, Hermes plugin, AI agents, agentic development, release evidence, live docs, developer tools, MCP, spec-driven development',
    ogAlt: 'ShipFrame — AI coding workflows for teams that plan, prove and ship',
  },
  pages: PAGES_EN,
  nav: {
    skipToContent: 'Skip to content',
    home: 'ShipFrame home',
    primaryNavigation: 'Primary navigation',
    mobileNavigation: 'Mobile navigation',
    toggleMenu: 'Toggle menu',
    switchLanguageTo: 'Switch language to',
    installTabsLabel: 'Installation method',
    githubAriaLabel: 'ShipFrame on GitHub',
    links: [
      { id: 'lifecycle', label: 'Lifecycle' },
      { id: 'features', label: 'Features' },
      { id: 'install', label: 'Install' },
      { id: 'proof', label: 'Proof' },
      { id: 'faq', label: 'FAQ' },
    ],
    pages: { quickstart: 'Quickstart', agents: 'Agents', compare: 'Compare' },
    github: 'Star on GitHub',
    install: 'Get started',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
  },
  hero: {
    badge: 'Open source · MIT · ChatGPT/Codex plugin · Claude Code · OpenCode · Hermes plugin',
    titleLead: 'AI coding workflows for teams that ',
    titleHighlight: 'plan, prove & ship',
    titleTail: '.',
    subtitle:
      'ShipFrame turns natural-language development requests into a repeatable delivery lifecycle — reusable skills, agent workflows, templates and release evidence. Give your AI agents discipline instead of vibes.',
    ctaPrimary: 'Install with Homebrew',
    ctaSecondary: 'Visit & star on GitHub',
    copy: 'Copy',
    copied: 'Copied!',
    runsWith: 'Runs with',
    metrics: [
      { value: '30+', label: 'Reusable skills' },
      { value: '24', label: 'Curated plugin skills' },
      { value: '8', label: 'Lifecycle stages' },
      { value: 'MIT', label: 'Open source' },
    ],
  },
  demo: {
    eyebrow: 'Watch it work',
    title: 'See ShipFrame on a real issue',
    subtitle:
      'First a real recorded run on a public repo, then a 30-second animated overview and an illustrative workflow animation.',
    real: {
      title: 'A real run, unedited',
      subtitle:
        'ShipFrame installed with npx, then Codex fixes a real GitHub issue test-first and opens a draft PR with the red and green test output as evidence. Recorded in a clean profile and sped up 1.6×.',
      playerLabel: 'Real recording: ShipFrame and Codex fix issue #1 of shipframe-demo test-first',
      stepsLabel: 'What happens in the recording',
      steps: [
        'Clone the public shipframe-demo repo and run npx shipframe@latest install --agents (skills plus the AGENTS.md workflow block).',
        'Read issue #1: the task list shows low-priority tasks first.',
        'Codex follows the ShipFrame bug workflow: it adds a failing regression test, shows it failing, makes the smallest fix, and runs npm test until all four tests pass.',
        'It reviews its own diff and writes a PR description with the real failing and passing test output.',
        'The change is committed, pushed and opened as a draft pull request.',
      ],
      issueLabel: 'Issue #1',
      prLabel: 'The resulting draft PR',
      repoLabel: 'Try it on the demo repo',
    },
    playerLabel: 'ShipFrame product overview video',
    transcriptLabel: 'Read the visual description',
    transcriptNotice:
      'This text describes what appears on screen; it is not a verbatim transcript or synchronized caption track for the audio.',
    transcript: [
      '00:00 — A dark grid appears with an open-source · MIT badge and the words “Vibe coding.”',
      '00:04 — The ShipFrame landing page and a mock terminal with a shortened, illustrative curl-style install command appear side by side. Use the Homebrew tab in the installation section for copyable commands.',
      '00:10 — A Spanish-language workflow graphic lists eight stages: refresh context, discover requirements, plan work, implement, verify, review, release evidence, and PR / MR.',
      '00:19 — A feature overview groups ShipFrame skills into core workflow, engineering discipline, release and evidence, integrations and product, knowledge wiki, and project profiles.',
      '00:24 — A verification panel shows example test/build commands with passing results.',
      '00:28 — The ShipFrame logo, the Spanish tagline “Planifica. Prueba. Publica.”, the install command, MIT license, and website appear.',
    ],
    simulationTitle: 'An illustrative workflow animation',
    simulationSubtitle:
      'This designed explainer is explicitly simulated; it is not a screen recording or a live ShipFrame session. It is silent; the full English transcript is available below.',
    simulationPlayerLabel: 'Simulated ShipFrame workflow explainer',
    simulationCaptionLabel: 'Silent animation · English transcript below',
    simulationTranscriptLabel: 'Read the English transcript',
    simulationTranscript: [
      '00:00 — AI coding workflows for teams that plan, prove and ship. A repeatable path from request to release evidence.',
      '00:05 — Turn a request into structured work: Request → Plan → Implement.',
      '00:10 — Make delivery evidence part of the work: Verify → Review → Release evidence. This is a lifecycle summary, not a completed run.',
      '00:15 — ShipFrame. Plan, prove and ship. Install with Homebrew. Visit and star on GitHub. These calls to action are not clickable in the video.',
    ],
  },
  lifecycle: {
    eyebrow: 'The core workflow',
    title: 'One disciplined lifecycle, every change',
    subtitle:
      'ShipFrame turns a request into a repeatable path — from context to a pull request backed by real proof.',
    architecture: {
      title: 'How it fits together',
      subtitle: 'Hooks, an orchestrator and specialist agents, with gates where it matters.',
      alt: 'Diagram: a prompt-router hook sends questions to a direct answer and real work to the orchestrator, which loads project context and delegates to plan, tests-first and implementation agents. A write guard asks for approval if the orchestrator edits directly. An independent reviewer approves or blocks the diff, proof-runner and deploy-evidence collect real output, and the result is a draft PR or MR with the evidence attached.',
      points: [
        'Entry: a prompt hook classifies each message. Questions get a direct answer; real work goes to the orchestrator.',
        'Orchestration: the orchestrator loads WIKI.md, AGENTS.md and the project profile, then routes one of 23 intents. If it tries to edit files itself, a write guard asks you first.',
        'Build: plan, then failing tests, then the smallest change that makes them pass.',
        'Quality and delivery: an independent reviewer approves or blocks the diff, real command output is collected, and a draft PR/MR carries the evidence.',
      ],
    },
    steps: [
      { title: 'Refresh context', desc: 'Read wiki, agents and git state before touching code.' },
      {
        title: 'Discover requirements',
        desc: 'Structured questioning turns vague ideas into specs.',
      },
      { title: 'Plan work', desc: 'Break the spec into ordered, file-level subtasks.' },
      { title: 'Implement', desc: 'Write scoped, production-ready code — no vibe coding.' },
      { title: 'Verify', desc: 'Drive the change end-to-end and observe real behavior.' },
      { title: 'Review', desc: 'Two-phase review: fast checks plus a SOLID audit.' },
      { title: 'Release evidence', desc: 'Collect concrete proof the deploy actually landed.' },
      { title: 'PR / MR', desc: 'Open a draft PR on GitHub or MR on GitLab, auto-populated.' },
    ],
  },
  problem: {
    eyebrow: 'Why ShipFrame',
    title: 'Stop shipping on vibes',
    lead: 'Ad-hoc prompting produces plausible code with no guarantees. ShipFrame gives your agents a process they can be held to.',
    before: {
      title: 'Vibe coding',
      points: [
        'Agents guess requirements and skip discovery',
        '“Done” means the code compiles, not that it works',
        'No repeatable plan, no paper trail',
        'Releases declared complete with no proof',
        'Every project reinvents its own conventions',
      ],
    },
    after: {
      title: 'With ShipFrame',
      points: [
        'Requirements captured before a line is written',
        'Every change verified end-to-end before review',
        'Ordered, file-level plans on real tickets',
        'Deploy evidence required before “done”',
        'Generic core + opt-in project profiles',
      ],
    },
  },
  features: {
    eyebrow: 'What’s inside',
    title: 'Batteries-included, not opinionated-to-a-fault',
    subtitle:
      'A curated set of skills and agent workflows that cover the whole delivery lifecycle — pick what you need.',
    groups: [
      {
        icon: 'workflow',
        title: 'Core workflow',
        desc: 'From context refresh to a populated pull request.',
        items: [
          'init-project & project-memory-refresh',
          'feature-discovery & plan-expert',
          'implement-task & code-review',
          'create-task, create-issue, create-pr',
        ],
      },
      {
        icon: 'shield',
        title: 'AI PR/MR reviewer',
        desc: 'Continuous, opt-in AI review where your team already collaborates.',
        items: [
          'Detects GitHub Actions or GitLab CI from the repository remote',
          'Use NaN Builders, Claude, OpenAI, or a custom endpoint',
          'Choose the suggested model or override its model ID',
          'One updating comment per request; no source-code push permissions',
        ],
      },
      {
        icon: 'discipline',
        title: 'Engineering discipline',
        desc: 'The habits that keep a codebase healthy.',
        items: [
          'domain-modeling & codebase-design',
          'tdd — red / green / refactor',
          'bug-diagnosis with a tight repro loop',
          'research against primary sources',
          'live-docs for version-compatible library docs',
        ],
      },
      {
        icon: 'shield',
        title: 'Release & evidence',
        desc: 'Never say “shipped” without proof.',
        items: [
          'project-profile & project-release',
          'release-checklist gates',
          'frontend-release & backend-release',
          'deploy-evidence before “done”',
          'evidence-audit for report claims',
        ],
      },
      {
        icon: 'plug',
        title: 'Integration & product',
        desc: 'Where agents meet the real world.',
        items: [
          'mcp-debugging with live tool evidence',
          'client-copy-review & bilingual checks',
          'a11y-auditor (WCAG 2.2)',
          'design-expert & design-system-docs',
        ],
      },
      {
        icon: 'book',
        title: 'Knowledge wiki',
        desc: 'A living, queryable brain for the project.',
        items: [
          'wiki-init — create the vault',
          'wiki-query — answer from the index',
          'wiki-sync — update from repo diffs',
          'wiki-forge — ingest source material',
        ],
      },
      {
        icon: 'layers',
        title: 'Project profiles',
        desc: 'Generic core, project-specific rules opt-in.',
        items: [
          'Repo topology & release process',
          'Smoke-test routes & version policy',
          'i18n rules & client copy constraints',
          'Language/runtime packs: JavaScript, TypeScript, PHP, Node.js, Python, Go, Rust',
          'Framework/build packs: Angular, Laravel, React/Vite, Next.js, NestJS, FastAPI',
          'MCP guidance and version-matched Live Docs; Context remains optional',
        ],
      },
    ],
  },
  install: {
    eyebrow: 'Installation',
    title: 'Up and running in one command',
    subtitle:
      'Install with Homebrew, npm or curl, then point ShipFrame at the agent you use: Claude Code, Codex CLI, OpenCode or any AGENTS.md-compatible agent.',
    trackers:
      'Tracker-agnostic: GitHub Issues by default; GitLab, Jira, Linear and ClickUp are optional — ClickUp is no longer required.',
    guidesLead: 'New here? Follow the 5-minute quickstart or the per-agent install guide.',
    reviewGuide: {
      title: 'Optional: turn on AI review for every PR/MR',
      intro:
        'Once ShipFrame is installed, opt into an AI reviewer that detects GitHub Actions or GitLab CI from your repository remote. Choose an AI API provider and model; one review comment updates as your PR/MR changes. Requires CI secrets.',
      toggle: 'Show the 4 setup steps',
      readmeLabel: 'Full AI reviewer guide in the README',
      steps: [
        {
          title: 'Run the setup at the repository root',
          desc: 'ShipFrame reads origin to select GitHub Actions or GitLab CI; the agent target (Codex, Claude, OpenCode, etc.) is a separate choice.',
          code: 'shipframe install --codex --pr-review nan-builders',
        },
        {
          title: 'Choose a provider and model',
          desc: 'Keep the suggested model or override it with --pr-review-model. NaN Builders defaults to glm5.3-flash; premium users can select glm5.3.',
          code: 'shipframe install --codex --pr-review nan-builders --pr-review-model glm5.3',
        },
        {
          title: 'Add CI secrets in the hosting platform',
          desc: 'Set SF_REVIEW_API_KEY as a CI secret. GitLab also needs SF_REVIEW_GITLAB_TOKEN (project access token, api scope, Reporter role) as a masked CI/CD variable.',
        },
        {
          title: 'Open a trusted PR or MR',
          desc: 'Commit the generated workflow files to the base branch, then open a same-repository request. Forks are skipped; the job only comments and never pushes code. GitLab source-branch CI runs only for trusted contributors.',
        },
      ],
    },
    tabs: [
      {
        id: 'brew',
        label: 'Homebrew',
        code: 'brew tap juanitourquiza/shipframe\nbrew install shipframe\nshipframe install --claude   # or --codex, --opencode, --agents, --all\nshipframe install --doctor',
      },
      {
        id: 'curl',
        label: 'One-line',
        code: 'curl -fsSL https://raw.githubusercontent.com/juanitourquiza/shipframe/main/install.sh | bash',
      },
      {
        id: 'npx',
        label: 'npx',
        code: 'npx shipframe install --claude   # or --codex, --opencode, --agents, --all\nnpx shipframe --version',
      },
      {
        id: 'hermes',
        label: 'Hermes plugin',
        code: 'hermes plugins install shipframe\n# repository fallback: hermes plugins install juanitourquiza/shipframe',
      },
      {
        id: 'herdr',
        label: 'Herdr plugin',
        code: 'herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes',
      },
      {
        id: 'clone',
        label: 'Local clone',
        code: 'git clone https://github.com/juanitourquiza/shipframe ~/tools/shipframe\ncd ~/tools/shipframe\n./install.sh --all\n./install.sh --repair --all\n./install.sh --uninstall --all --yes',
      },
    ],
    copy: 'Copy',
    copied: 'Copied!',
    targetsTitle: 'Use it from your skills picker',
    targetsHead: {
      tool: 'Tool',
      skills: 'Discovery after install',
      orchestration: 'Run a workflow',
    },
    targets: [
      { tool: 'Claude Code', skills: 'Plugin namespace', orchestration: '/shipframe:code-review' },
      { tool: 'Codex CLI', skills: '/skills picker', orchestration: '$code-review' },
      {
        tool: 'ChatGPT/Codex plugin',
        skills: 'Public curated plugin',
        orchestration: 'Open ChatGPT plugin',
      },
      { tool: 'OpenCode', skills: 'Native skill discovery', orchestration: 'OpenCode skill tool' },
      {
        tool: 'Hermes Agent',
        skills: 'Native plugin',
        orchestration: 'shipframe:<skill>',
      },
      {
        tool: 'Herdr plugin',
        skills: 'Separate Herdr install',
        orchestration: 'Workspace/pane workflow surface',
      },
      {
        tool: 'AGENTS.md-compatible agents (Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline)',
        skills: '~/.agents/skills via --agents',
        orchestration: 'Agent Skills / AGENTS.md',
      },
    ],
    note: 'Native discovery, no lock-in: the ShipFrame GitHub repository includes 30+ skills and optional technology packs; Homebrew installs the stable tagged base toolkit. The Hermes Agent plugin is installed from the catalog with hermes plugins install shipframe (repository fallback: hermes plugins install juanitourquiza/shipframe). The Herdr plugin is installed separately with herdr plugin install, and the ChatGPT/Codex plugin packages 24 curated workflows for public plugin use. ShipFrame can also be paired optionally with Caveman for more concise internal agent responses. Live Docs uses dependency versions from project lockfiles; when connected, Context MCP can provide matching docs. init-project may suggest setup based on the detected stack, but never installs Context or edits host config. Official versioned docs remain the fallback.',
  },
  proof: {
    eyebrow: 'Proof before claims',
    title: 'Run verification commands before saying done',
    subtitle:
      'ShipFrame keeps public claims grounded in evidence. The optional proof-runner reads checklist steps with explicit Verify commands, runs only approved commands, and reports exactly what passed.',
    commandsTitle: 'What proof-runner checks',
    commands: [
      {
        title: 'Explicit commands',
        desc: 'Checklist items use Verify: `command` so agents know the exact proof step to run.',
      },
      {
        title: 'Dry-run first',
        desc: 'Commands are listed before execution, with separate approval for risky deploys, paid providers, emails or production mutations.',
      },
      {
        title: 'Exit-zero proof only',
        desc: 'A step is marked proven only when its command exits 0; failed commands and missing Verify lines stay visible.',
      },
    ],
    useCasesTitle: 'Where it helps',
    useCases: [
      {
        title: 'High-risk changes',
        desc: 'Make verification explicit before touching fragile flows or customer-facing paths.',
      },
      {
        title: 'Releases',
        desc: 'Pair proof-runner with release-checklist and deploy-evidence to separate local proof from deployed proof.',
      },
      {
        title: 'Client work',
        desc: 'Show which requested steps were actually verified without inventing adoption or usage metrics.',
      },
    ],
    disclaimer:
      'The ShipFrame CLI, plugins and MCP server collect no telemetry, analytics or user data (see PRIVACY.md); this website uses Google Analytics 4 to count visits and clicks. Private metrics can stay in private dashboards; public copy should cite concrete proof instead of volatile reach numbers.',
  },
  audience: {
    eyebrow: 'Who it’s for',
    title: 'Built for teams that take shipping seriously',
    subtitle:
      'ShipFrame fits the way real teams already work — tickets, branches and pull requests.',
    items: [
      {
        icon: 'ticket',
        title: 'Ticket-driven teams',
        desc: 'Work from tickets, Git branches and PRs/MRs with agents that respect the flow.',
      },
      {
        icon: 'compass',
        title: 'Developers who want discipline',
        desc: 'Get agent help without vibe coding — every step is explicit and reviewable.',
      },
      {
        icon: 'check',
        title: 'Projects that need proof',
        desc: 'Require exact release evidence before any change is declared complete.',
      },
      {
        icon: 'grid',
        title: 'Multi-project teams',
        desc: 'Share one generic core, then layer project-specific profiles per repo.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered',
    subtitle: 'Everything you need to know before you install ShipFrame.',
    items: [
      {
        q: 'What is ShipFrame?',
        a: 'ShipFrame is an open-source AI coding workflow toolkit. It gives AI agents a repeatable delivery lifecycle — reusable skills, agent workflows, templates and project profiles — so teams can plan, prove and ship software changes with discipline instead of ad-hoc prompting.',
      },
      {
        q: 'Which AI tools does ShipFrame support?',
        a: 'ShipFrame works with Claude Code (plugin-managed agents and hooks), Codex CLI (a routing table in AGENTS.md without changing your config.toml), the public ChatGPT/Codex plugin (24 curated workflows), OpenCode (symlinked skills plus converted agents that inherit your global/default model unless you override it), Hermes Agent (a native plugin with read-only shipframe:<skill> entries), and Herdr as a separate local workflow plugin. Agents that read AGENTS.md or Agent Skills — such as Cursor, Gemini CLI, GitHub Copilot, Windsurf and Cline — are covered by the generic --agents target, which installs to ~/.agents/skills. A single base toolkit install can target one, several or all supported agent tools; Hermes and Herdr use their own plugin install commands.',
      },

      {
        q: 'Do ShipFrame skills appear in /skills?',
        a: 'Yes in Codex after shipframe install --codex: open /skills and invoke workflows with $code-review, $plan-expert and the other installed skills. Claude Code uses the /shipframe:<skill> namespace, for example /shipframe:code-review. ChatGPT can open the curated public plugin, OpenCode loads skills through its native skill tool after shipframe install --opencode, and Hermes registers the same skills as shipframe:<skill>.',
      },
      {
        q: 'Is ShipFrame free and open source?',
        a: 'Yes. ShipFrame is released under the permissive MIT License and is free to use in personal and commercial projects. Third-party material remains under its original notices.',
      },
      {
        q: 'How do I install ShipFrame?',
        a: 'Run the one-line installer with curl, install the base toolkit via Homebrew (brew tap juanitourquiza/shipframe && brew install shipframe), run npx shipframe install --<target> without Homebrew, or clone the repository and run ./install.sh with --claude, --codex, --opencode, --agents or --all. Check the installed version with shipframe --version and update with shipframe upgrade (or brew upgrade shipframe). Install the Hermes Agent plugin from the catalog with hermes plugins install shipframe (repository fallback: hermes plugins install juanitourquiza/shipframe). Install the Herdr surface separately with herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes; docs: https://github.com/juanitourquiza/shipframe/blob/main/docs/install.md#herdr-local-workflow-plugin. Validate safely with --doctor --repo-only, restore managed files with --repair, and remove ShipFrame-managed artifacts with --uninstall.',
      },
      {
        q: 'How do I enable the opt-in AI PR/MR reviewer?',
        a: 'From the root of each target Git repository, run `shipframe install --codex --pr-review nan-builders`. ShipFrame detects GitHub Actions or GitLab CI from origin; pass `--pr-review-platform github|gitlab` when needed. Choose the provider and override the suggested model with `--pr-review-model <model-id>`. Commit the generated files to the base branch, then add `SF_REVIEW_API_KEY` as a CI secret. GitLab also requires `SF_REVIEW_GITLAB_TOKEN` as a masked CI/CD variable. Fork PRs/MRs are skipped; the reviewer only comments and never pushes code. GitLab source-branch CI config can access secrets, so enable it only for trusted contributors.',
        links: [
          {
            label: 'Public GitHub workflow example',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/.github/workflows/shipframe-review.yml',
          },
          {
            label: 'GitLab CI template',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/templates/pr-review/shipframe-review.gitlab.yml.tmpl',
          },
          {
            label: 'Full setup guide in the README',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/docs/pr-review.md',
          },
        ],
      },
      {
        q: 'What is Live Docs?',
        a: 'Live Docs is an optional skill that checks documentation compatible with the dependency version before an external API change. ShipFrame recommends Context MCP for local versioned docs, but installation and doctor only detect it, print commands, and continue normally without installing tools or editing MCP configuration.',
      },
      {
        q: 'Do I have to change my existing workflow?',
        a: 'No. ShipFrame is designed around tickets, Git branches and pull/merge requests — the way most teams already work. You adopt only the skills you want, and project-specific behavior stays in opt-in profiles.',
      },
      {
        q: 'Do I need ClickUp or a specific issue tracker?',
        a: 'No. ShipFrame workflows are tracker-agnostic. GitHub Issues is the default; GitLab, Jira, Linear and ClickUp are optional integrations, and ClickUp is no longer required.',
      },
      {
        q: 'Does it work with both GitHub and GitLab?',
        a: 'Yes. ShipFrame closes the loop with Draft Pull Requests on GitHub (via the gh CLI) and Draft Merge Requests on GitLab (via the glab CLI). The create-pr skill auto-detects the provider from your origin remote.',
      },
      {
        q: 'What are project profiles?',
        a: 'Project profiles keep project-specific rules out of the generic core. A repo opts in with shipframe.profile.md or .shipframe/profile.md to define release process, smoke-test routes, version policy, i18n rules and integration checks.',
      },
      {
        q: 'Does ShipFrame need a memory system?',
        a: 'No. Engram is an optional recommended companion for persistent memory across sessions. ShipFrame also offers opt-in repo-based Markdown memory for GitHub collaboration: you choose whether to initialize it and whether to open a Draft PR with reviewed files. Nothing is published unless you explicitly approve the GitHub Draft PR; it never auto-merges and requires neither Engram nor GitHub memory.',
      },
    ],
  },
  cta: {
    title: 'Give your AI agents a process worth trusting',
    subtitle:
      'Install ShipFrame or open the curated ChatGPT/Codex plugin, then turn every request into a plan, a verified change and real release evidence, with optional version-compatible live library documentation.',
    primary: 'Get started',
    secondary: 'Read the docs',
    plugin: 'Open ChatGPT plugin',
  },
  footer: {
    tagline: 'AI coding workflows for teams that plan, prove and ship.',
    madeBy: 'Made by',
    madeByName: 'hackeruna',
    contact: 'Contact',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Lifecycle', href: '#lifecycle' },
          { label: 'Features', href: '#features' },
          { label: 'Install', href: '#install' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      {
        title: 'Guides',
        links: [
          { label: 'Quickstart', href: '/quickstart/' },
          { label: 'Install per agent', href: '/agents/' },
          { label: 'Compare', href: '/compare/' },
        ],
      },
      {
        title: 'Resources',
        links: [
          {
            label: 'GitHub repository',
            href: 'https://github.com/juanitourquiza/shipframe',
            external: true,
          },
          {
            label: 'README & docs',
            href: 'https://github.com/juanitourquiza/shipframe#readme',
            external: true,
          },
          {
            label: 'ChatGPT plugin',
            href: 'https://chatgpt.com/plugins/plugins_6a88e6256bb48191a343d39dace5e05c',
            external: true,
          },
          {
            label: 'Releases',
            href: 'https://github.com/juanitourquiza/shipframe/releases',
            external: true,
          },
          {
            label: 'MIT License',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/LICENSE',
            external: true,
          },
        ],
      },
    ],
    rights: 'All rights reserved.',
    license: 'Released under the MIT License.',
  },
};
