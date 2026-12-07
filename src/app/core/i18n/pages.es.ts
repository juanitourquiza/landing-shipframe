import { PagesContent } from './content.model';
import { SITE } from '../site.config';

export const PAGES_ES: PagesContent = {
  copy: 'Copiar',
  copied: '¡Copiado!',
  quickstart: {
    seo: {
      title: 'Guía rápida de ShipFrame — Instala y ejecuta tu primer workflow de IA en 5 minutos',
      description:
        'Instala ShipFrame con Homebrew, npx o curl, conecta Claude Code, Codex CLI, OpenCode o cualquier agente compatible con AGENTS.md, y prueba tus tres primeros prompts: planificar un issue, implementar una tarea y revisar tus cambios.',
      keywords:
        'guía rápida ShipFrame, instalar ShipFrame, npx shipframe, skills Claude Code, skills Codex CLI, AGENTS.md, tutorial flujo de trabajo IA',
      ogAlt: 'Guía rápida de ShipFrame — instala, conecta tu agente y ejecuta tus primeros prompts',
    },
    eyebrow: 'Guía rápida',
    title: 'De la instalación a tu primer cambio revisado en unos 5 minutos',
    subtitle:
      'Instala el toolkit, conecta el agente que ya usas y prueba tres prompts que cubren planificación, implementación y revisión.',
    duration: 'Unos 5 minutos · macOS, Linux o Windows · sin cuenta',
    steps: [
      {
        title: 'Instala ShipFrame',
        desc: 'Elige un instalador. Homebrew y npm son los más rápidos; el script curl funciona en cualquier shell de macOS o Linux. En Windows, ejecuta npx desde PowerShell con Git for Windows instalado (o usa WSL).',
        code: 'brew tap juanitourquiza/shipframe\nbrew install shipframe\n\n# o, sin Homebrew\nnpx shipframe install --claude',
      },
      {
        title: 'Conecta tu agente',
        desc: 'Elige el target del agente que usas. --agents instala en ~/.agents/skills para herramientas que leen AGENTS.md o Agent Skills (Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline).',
        code: 'shipframe install --claude     # Claude Code\nshipframe install --codex      # Codex CLI\nshipframe install --opencode   # OpenCode\nshipframe install --agents     # agentes compatibles con AGENTS.md',
        hint: 'Todos los hosts, incluidos los plugins Hermes, Herdr y ChatGPT, están en la página de agentes.',
      },
      {
        title: 'Comprueba la instalación',
        desc: 'Confirma la versión y ejecuta el doctor antes de tu primer prompt; revisa la instalación y reporta lo que encuentra.',
        code: 'shipframe --version\nshipframe install --doctor',
      },
    ],
    promptsTitle: 'Tus tres primeros prompts',
    promptsIntro:
      'Abre tu agente dentro de un repositorio Git y pide en lenguaje natural. ShipFrame dirige cada petición a la skill de workflow correspondiente.',
    promptSkillLabel: 'Workflow',
    promptExpectLabel: 'Qué esperar',
    prompts: [
      {
        prompt: 'Planifica este issue: #42',
        skill: 'plan-expert',
        expect:
          'Una lista ordenada de subtareas con los archivos implicados, criterios de aceptación, lo que queda fuera de alcance y una definición de terminado — antes de escribir código.',
      },
      {
        prompt: 'Implementa la tarea #12',
        skill: 'implement-task',
        expect:
          'El agente lee el contexto del proyecto, cambia solo los archivos planificados, ejecuta tus comandos de verificación y prepara un commit y la descripción de un PR/MR en borrador.',
      },
      {
        prompt: 'Revisa mis cambios',
        skill: 'code-review',
        expect:
          'Hallazgos agrupados por severidad con referencias a archivos sobre calidad, estructura, seguridad, rendimiento y cobertura de tests, con un veredicto claro.',
      },
    ],
    trackersTitle: 'Funciona con tu gestor de tareas',
    trackersDesc:
      'Los workflows no dependen de un tracker. GitHub Issues es el predeterminado; GitLab, Jira, Linear y ClickUp son integraciones opcionales y ninguna es obligatoria.',
    updateTitle: 'Mantente al día',
    updateDesc:
      'Actualiza desde la CLI, o con Homebrew si lo instalaste así. Las versiones estables se etiquetan como vX.Y.Z en GitHub.',
    updateCode: 'shipframe upgrade\n# instalaciones con Homebrew\nbrew upgrade shipframe',
    next: {
      title: 'Siguientes pasos',
      links: [
        { label: 'Configura tu agente', href: '/es/agents/' },
        { label: 'Mira cómo encaja con herramientas de specs', href: '/es/compare/' },
        { label: 'Volver al resumen', href: '/es/' },
      ],
      repo: 'Lee el README completo en GitHub',
    },
  },
  agents: {
    seo: {
      title: 'ShipFrame para Claude Code, Codex CLI, OpenCode, Cursor, Gemini CLI y más',
      description:
        'Instala los workflows de ShipFrame por agente: Claude Code, Codex CLI, OpenCode, Hermes Agent, Herdr, el plugin ChatGPT/Codex y agentes compatibles con AGENTS.md como Cursor, Gemini CLI, GitHub Copilot, Windsurf y Cline con --agents.',
      keywords:
        'agentes ShipFrame, skills Claude Code, skills Codex CLI, skills OpenCode, plugin Hermes Agent, plugin Herdr, AGENTS.md, Agent Skills, Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline',
      ogAlt: 'Guía de instalación de ShipFrame para cada agente de IA soportado',
    },
    eyebrow: 'Agentes soportados',
    title: 'Un toolkit, instalado como cada agente espera',
    subtitle:
      'ShipFrame usa el discovery nativo de cada host — plugins, pickers de skills o AGENTS.md — para que los workflows se sientan integrados y no añadidos.',
    hostsTitle: 'Instalación por agente',
    installLabel: 'Instalar',
    usageLabel: 'Ejecutar un workflow',
    hosts: [
      {
        id: 'claude',
        name: 'Claude Code',
        summary: 'Skills, agentes y hooks gestionados por el plugin bajo el namespace shipframe.',
        code: 'shipframe install --claude',
        usage: '/shipframe:code-review',
      },
      {
        id: 'codex',
        name: 'Codex CLI',
        summary:
          'Las skills aparecen en el picker /skills y se añade una tabla de routing a AGENTS.md; tu config.toml sigue siendo tuyo. Los roles nativos de subagentes son opcionales.',
        code: 'shipframe install --codex\n# roles nativos opcionales\nshipframe install --codex --codex-agents',
        usage: '/skills → $code-review',
      },
      {
        id: 'opencode',
        name: 'OpenCode',
        summary:
          'Las skills se cargan con la herramienta nativa skill de OpenCode; los agentes convertidos heredan tu modelo global/default salvo que lo cambies.',
        code: 'shipframe install --opencode',
        usage: 'Herramienta skill de OpenCode → code-review',
      },
      {
        id: 'hermes',
        name: 'Hermes Agent',
        summary: 'Un plugin nativo que registra entradas de solo lectura shipframe:<skill>.',
        code: 'hermes plugins install shipframe\n# alternativa desde el repo\nhermes plugins install juanitourquiza/shipframe',
        usage: 'shipframe:code-review',
        docs: { label: 'Configuración de Hermes en el README', href: `${SITE.repo}#hermes-agent` },
      },
      {
        id: 'herdr',
        name: 'Herdr',
        summary: 'Un plugin local de workflow separado para workspaces y panes de Herdr.',
        code: 'herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes',
        usage: 'Superficie de workflow en workspaces/panes de Herdr',
        docs: {
          label: 'Plugin Herdr en el README',
          href: `${SITE.repo}#herdr-local-workflow-plugin`,
        },
      },
      {
        id: 'chatgpt',
        name: 'Plugin ChatGPT/Codex',
        summary: 'El plugin público empaqueta 24 workflows curados — sin instalar nada localmente.',
        code: SITE.plugin,
        usage: 'Abrir el plugin en ChatGPT',
      },
    ],
    agentsMd: {
      title: 'Agentes compatibles con AGENTS.md',
      desc: 'El target genérico --agents instala las skills de ShipFrame en ~/.agents/skills para agentes que leen AGENTS.md o el formato Agent Skills.',
      code: 'shipframe install --agents\n# o sin Homebrew\nnpx shipframe install --agents',
      toolsLabel: 'Ejemplos',
      tools: ['Cursor', 'Gemini CLI', 'GitHub Copilot', 'Windsurf', 'Cline'],
      note: 'Cómo se descubren las skills depende del soporte de AGENTS.md / Agent Skills de cada herramienta — revisa su documentación para saber dónde busca skills.',
    },
    allTitle: '¿Varios agentes en la misma máquina?',
    allDesc:
      'Ejecuta el instalador una vez por target, o usa --all. El doctor valida el resultado, y los archivos gestionados por ShipFrame se pueden reparar o desinstalar cuando quieras.',
    allCode: 'shipframe install --all\nshipframe install --doctor',
    next: {
      title: 'Siguientes pasos',
      links: [
        { label: 'Ejecuta tus primeros prompts en la guía rápida', href: '/es/quickstart/' },
        { label: 'Compara ShipFrame con herramientas de specs', href: '/es/compare/' },
        { label: 'Volver al resumen', href: '/es/' },
      ],
      repo: 'Lee la documentación de instalación en GitHub',
    },
  },
  compare: {
    seo: {
      title: 'ShipFrame vs GitHub Spec Kit vs OpenSpec vs colecciones de prompts — Cómo encajan',
      description:
        'Una comparación justa entre ShipFrame, GitHub Spec Kit, OpenSpec y colecciones sueltas de prompts o skills: en qué se enfoca cada uno, dónde se solapan y cómo combinar herramientas de specs con un workflow de entrega.',
      keywords:
        'ShipFrame vs Spec Kit, ShipFrame vs OpenSpec, desarrollo guiado por especificación, GitHub Spec Kit, OpenSpec, comparación flujos de trabajo IA, colecciones de prompts, Agent Skills',
      ogAlt: 'Cómo encajan ShipFrame, GitHub Spec Kit, OpenSpec y las colecciones de prompts',
    },
    eyebrow: 'Comparar',
    title: 'Cómo encaja ShipFrame con herramientas de specs y colecciones de prompts',
    subtitle:
      'Estos proyectos resuelven partes distintas del desarrollo asistido por IA. La mayoría de los equipos los combina en lugar de elegir solo uno.',
    intro:
      'Las herramientas de specs ayudan a acordar qué construir. Las colecciones de prompts y skills aportan piezas reutilizables. ShipFrame se enfoca en el ciclo de entrega alrededor de un cambio — contexto, planificación, implementación, verificación, revisión y evidencia de release — en los agentes que ya usas.',
    tableCaption: 'Áreas de enfoque de un vistazo, según la descripción pública de cada proyecto',
    aspectLabel: 'Aspecto',
    tools: [
      { name: 'ShipFrame' },
      { name: 'GitHub Spec Kit', href: 'https://github.com/github/spec-kit' },
      { name: 'OpenSpec', href: 'https://github.com/Fission-AI/OpenSpec' },
      { name: 'Colecciones de prompts / skills' },
    ],
    rows: [
      {
        aspect: 'Enfoque principal',
        values: [
          'Workflow de entrega completo: planificar, implementar, verificar, revisar, evidencia de release, PR/MR',
          'Desarrollo guiado por especificación: convertir la intención en specs, planes y tareas',
          'Desarrollo guiado por especificación: acordar propuestas de cambio y specs antes del código',
          'Prompts reutilizables o skills individuales que ensamblas tú',
        ],
      },
      {
        aspect: 'Artefactos principales',
        values: [
          'Planes, cambios verificados, hallazgos de revisión, evidencia de release, PRs/MRs en borrador',
          'Documentos de especificación y planificación en el repositorio',
          'Specs y propuestas de cambio en el repositorio',
          'Archivos de prompts o skills',
        ],
      },
      {
        aspect: 'Verificación y prueba de release',
        values: [
          'Workflows incluidos (proof-runner, release-checklist, deploy-evidence)',
          'Fuera de su foco principal — consulta la documentación del proyecto',
          'Fuera de su foco principal — consulta la documentación del proyecto',
          'Depende de lo que reúnas',
        ],
      },
      {
        aspect: 'Agentes soportados',
        values: [
          'Claude Code, Codex CLI, OpenCode, Hermes, Herdr, plugin ChatGPT, agentes compatibles con AGENTS.md',
          'Varios agentes de código con IA — consulta la documentación del proyecto',
          'Varios asistentes de código con IA — consulta la documentación del proyecto',
          'Varía según la colección',
        ],
      },
      {
        aspect: 'Licencia',
        values: [
          'MIT',
          'Open source — ver el repositorio',
          'Open source — ver el repositorio',
          'Varía',
        ],
      },
    ],
    fitTitle: 'Cómo encajan',
    fit: [
      {
        title: 'Primero la spec, luego la entrega',
        desc: 'Usa Spec Kit u OpenSpec para acordar la especificación y deja que plan-expert, implement-task y code-review de ShipFrame la lleven hasta la verificación y la revisión.',
      },
      {
        title: 'Colecciones como insumo',
        desc: 'Conserva los prompts y skills que ya te gustan. ShipFrame se instala junto a ellos mediante el discovery nativo de cada agente, sin lock-in.',
      },
      {
        title: 'Las pruebas como estándar común',
        desc: 'Venga de donde venga el plan, proof-runner y deploy-evidence de ShipFrame mantienen el “listo” atado a comandos que realmente pasaron.',
      },
    ],
    disclaimer:
      'Las descripciones de otros proyectos son intencionalmente generales y se basan en su documentación pública. Las funciones cambian rápido — revisa el repositorio de cada proyecto para conocer su alcance actual.',
    next: {
      title: 'Siguientes pasos',
      links: [
        { label: 'Prueba ShipFrame en 5 minutos', href: '/es/quickstart/' },
        { label: 'Instala para tu agente', href: '/es/agents/' },
        { label: 'Volver al resumen', href: '/es/' },
      ],
      repo: 'Explora ShipFrame en GitHub',
    },
  },
};
