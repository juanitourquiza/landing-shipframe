import { Content } from './content.model';
import { PAGES_ES } from './pages.es';

export const ES: Content = {
  seo: {
    title: 'ShipFrame — Flujos de trabajo de IA para equipos que planifican, prueban y publican',
    description:
      'ShipFrame es un toolkit open source de flujos de trabajo con IA para Claude Code, Codex CLI, plugin ChatGPT/Codex, OpenCode y Hermes Agent. Convierte peticiones en lenguaje natural en un ciclo repetible: planificar, implementar, verificar, revisar y publicar con evidencia real de release y documentación opcional compatible con las versiones de las librerías.',
    keywords:
      'flujo de trabajo IA, Claude Code, Codex CLI, plugin ChatGPT, OpenCode, Hermes Agent, plugin Hermes, agentes de IA, desarrollo con agentes, evidencia de release, live docs, herramientas para desarrolladores, MCP, desarrollo guiado por especificación',
    ogAlt: 'ShipFrame — flujos de trabajo de IA para equipos que planifican, prueban y publican',
  },
  pages: PAGES_ES,
  nav: {
    skipToContent: 'Saltar al contenido',
    home: 'Inicio de ShipFrame',
    primaryNavigation: 'Navegación principal',
    mobileNavigation: 'Navegación móvil',
    toggleMenu: 'Alternar menú',
    switchLanguageTo: 'Cambiar idioma a',
    installTabsLabel: 'Método de instalación',
    githubAriaLabel: 'ShipFrame en GitHub',
    links: [
      { id: 'lifecycle', label: 'Ciclo' },
      { id: 'features', label: 'Funciones' },
      { id: 'install', label: 'Instalación' },
      { id: 'proof', label: 'Pruebas' },
      { id: 'faq', label: 'FAQ' },
    ],
    pages: { quickstart: 'Guía rápida', agents: 'Agentes', compare: 'Comparar' },
    github: 'Estrella en GitHub',
    install: 'Empezar',
    themeLight: 'Cambiar a modo claro',
    themeDark: 'Cambiar a modo oscuro',
  },
  hero: {
    badge: 'Open source · MIT · plugin ChatGPT/Codex · Claude Code · OpenCode · plugin Hermes',
    titleLead: 'Flujos de trabajo de IA para equipos que ',
    titleHighlight: 'planifican, prueban y publican',
    titleTail: '.',
    subtitle:
      'ShipFrame convierte peticiones en lenguaje natural en un ciclo de entrega repetible — skills reutilizables, workflows de agentes, plantillas y evidencia de release. Dale disciplina a tus agentes de IA en lugar de improvisación.',
    ctaPrimary: 'Instalar con Homebrew',
    ctaSecondary: 'Visitar y dar estrella en GitHub',
    copy: 'Copiar',
    copied: '¡Copiado!',
    runsWith: 'Funciona con',
    metrics: [
      { value: '30+', label: 'Skills reutilizables' },
      { value: '24', label: 'Skills curadas del plugin' },
      { value: '8', label: 'Etapas del ciclo' },
      { value: 'MIT', label: 'Open source' },
    ],
  },
  demo: {
    eyebrow: 'Míralo funcionar',
    title: 'Mira ShipFrame en un issue real',
    subtitle:
      'Primero una ejecución real grabada sobre un repo público; después, un resumen animado de 30 segundos y una animación ilustrativa del workflow.',
    real: {
      title: 'Una ejecución real, sin editar',
      subtitle:
        'ShipFrame se instala con npx y Codex arregla un issue real de GitHub empezando por el test, y abre un PR borrador con la salida de los tests en rojo y en verde como evidencia. Grabado en un perfil limpio y acelerado 1,6×.',
      playerLabel:
        'Grabación real: ShipFrame y Codex arreglan el issue #1 de shipframe-demo empezando por el test',
      stepsLabel: 'Qué pasa en la grabación',
      steps: [
        'Se clona el repo público shipframe-demo y se ejecuta npx shipframe@latest install --agents (skills y el bloque de workflow en AGENTS.md).',
        'Se lee el issue #1: la lista muestra primero las tareas de prioridad baja.',
        'Codex sigue el workflow de bugs de ShipFrame: agrega un test de regresión, muestra que falla, hace el arreglo mínimo y corre npm test hasta que pasan los cuatro tests.',
        'Revisa su propio diff y escribe la descripción del PR con la salida real de los tests en rojo y en verde.',
        'El cambio se commitea, se sube y se abre como pull request borrador.',
      ],
      issueLabel: 'Issue #1',
      prLabel: 'El PR borrador resultante',
      repoLabel: 'Pruébalo en el repo demo',
    },
    playerLabel: 'Video de presentación de ShipFrame',
    transcriptLabel: 'Leer la descripción visual',
    transcriptNotice:
      'Este texto describe lo que aparece en pantalla; no es una transcripción literal ni subtítulos sincronizados del audio.',
    transcript: [
      '00:00 — Aparece una cuadrícula oscura con el distintivo “open source · MIT” y las palabras “Vibe coding”.',
      '00:04 — Se muestran la landing de ShipFrame y una terminal ilustrativa con un comando curl de instalación abreviado. Usa la pestaña Homebrew de la sección de instalación para copiar los comandos.',
      '00:10 — Una gráfica en español enumera ocho etapas: refrescar contexto, descubrir requisitos, planificar, implementar, verificar, revisar, evidencia de release y PR / MR.',
      '00:19 — Una vista de funciones agrupa las skills de ShipFrame en flujo central, disciplina de ingeniería, release y evidencia, integración y producto, wiki y perfiles de proyecto.',
      '00:24 — Un panel de verificación muestra ejemplos de comandos de pruebas/build con resultados aprobados.',
      '00:28 — Aparecen el logo de ShipFrame, el lema “Planifica. Prueba. Publica.”, el comando de instalación, la licencia MIT y el sitio web.',
    ],
    simulationTitle: 'Animación ilustrativa del flujo',
    simulationSubtitle:
      'Este explicador diseñado es una simulación explícita; no es una grabación de pantalla ni una sesión real de ShipFrame. Es una animación sin audio; la transcripción completa en español está disponible abajo.',
    simulationPlayerLabel: 'Explicador simulado del flujo de ShipFrame',
    simulationCaptionLabel: 'Animación sin audio · transcripción en español abajo',
    simulationTranscriptLabel: 'Leer la transcripción en español',
    simulationTranscript: [
      '00:00 — Flujos de trabajo de IA para equipos que planifican, prueban y publican. Un camino repetible desde la solicitud hasta la evidencia de entrega.',
      '00:05 — Convierte una solicitud en trabajo estructurado: Solicitud → Planificar → Implementar.',
      '00:10 — Incorpora evidencia al proceso: Verificar → Revisar → Evidencia de publicación. Es un resumen del ciclo, no una ejecución completada.',
      '00:15 — ShipFrame. Planifica, prueba y publica. Instala con Homebrew. Visita GitHub y deja una estrella. Estas llamadas a la acción no son interactivas en el video.',
    ],
  },
  lifecycle: {
    eyebrow: 'El flujo central',
    title: 'Un ciclo disciplinado para cada cambio',
    subtitle:
      'ShipFrame convierte una petición en un camino repetible — desde el contexto hasta un pull request respaldado por pruebas reales.',
    architecture: {
      title: 'Cómo encaja todo',
      subtitle: 'Hooks, un orquestador y agentes especialistas, con controles donde importan.',
      alt: 'Diagrama: un hook clasifica cada mensaje; las preguntas se responden directo y el trabajo real va al orquestador, que carga el contexto del proyecto y delega en agentes de plan, tests primero e implementación. Un guard pide aprobación si el orquestador edita directo. Un revisor independiente aprueba o bloquea el diff, proof-runner y deploy-evidence recogen salida real y el resultado es un PR o MR borrador con la evidencia.',
      points: [
        'Entrada: un hook clasifica cada mensaje. Las preguntas se responden directo; el trabajo real va al orquestador.',
        'Orquestación: el orquestador carga WIKI.md, AGENTS.md y el perfil del proyecto y elige uno de 23 intents. Si intenta editar archivos por su cuenta, un guard te pide aprobación.',
        'Construcción: plan, luego tests que fallan, luego el cambio mínimo que los hace pasar.',
        'Calidad y entrega: un revisor independiente aprueba o bloquea el diff, se recoge salida real de los comandos y un PR/MR borrador lleva la evidencia.',
      ],
    },
    steps: [
      {
        title: 'Refrescar contexto',
        desc: 'Lee wiki, agentes y estado de git antes de tocar código.',
      },
      {
        title: 'Descubrir requisitos',
        desc: 'Preguntas estructuradas convierten ideas vagas en especificaciones.',
      },
      {
        title: 'Planificar el trabajo',
        desc: 'Divide la especificación en subtareas ordenadas a nivel de archivo.',
      },
      { title: 'Implementar', desc: 'Código listo para producción y acotado — sin improvisar.' },
      {
        title: 'Verificar',
        desc: 'Ejecuta el cambio de punta a punta y observa el comportamiento real.',
      },
      { title: 'Revisar', desc: 'Revisión en dos fases: chequeos rápidos y auditoría SOLID.' },
      {
        title: 'Evidencia de release',
        desc: 'Reúne pruebas concretas de que el deploy realmente ocurrió.',
      },
      { title: 'PR / MR', desc: 'Abre un draft PR en GitHub o MR en GitLab, autocompletado.' },
    ],
  },
  problem: {
    eyebrow: 'Por qué ShipFrame',
    title: 'Deja de publicar por intuición',
    lead: 'El prompting improvisado produce código plausible sin garantías. ShipFrame le da a tus agentes un proceso al que se les puede exigir.',
    before: {
      title: 'Vibe coding',
      points: [
        'Los agentes adivinan requisitos y saltan el descubrimiento',
        '“Listo” significa que compila, no que funciona',
        'Sin plan repetible ni rastro documental',
        'Releases declarados completos sin pruebas',
        'Cada proyecto reinventa sus convenciones',
      ],
    },
    after: {
      title: 'Con ShipFrame',
      points: [
        'Requisitos capturados antes de escribir una línea',
        'Cada cambio verificado de punta a punta antes de revisar',
        'Planes ordenados a nivel de archivo sobre tickets reales',
        'Evidencia de deploy obligatoria antes del “listo”',
        'Núcleo genérico + perfiles de proyecto opcionales',
      ],
    },
  },
  features: {
    eyebrow: 'Qué incluye',
    title: 'Todo lo necesario, sin dogmatismos',
    subtitle:
      'Un conjunto curado de skills y workflows de agentes que cubren todo el ciclo de entrega — usa lo que necesites.',
    groups: [
      {
        icon: 'workflow',
        title: 'Flujo central',
        desc: 'Del refresco de contexto a un pull request completo.',
        items: [
          'init-project y project-memory-refresh',
          'feature-discovery y plan-expert',
          'implement-task y code-review',
          'create-task, create-issue, create-pr',
        ],
      },
      {
        icon: 'shield',
        title: 'Revisor IA de PR/MR',
        desc: 'Revisión de IA continua y opt-in donde el equipo ya colabora.',
        items: [
          'Detecta GitHub Actions o GitLab CI desde el remoto del repositorio',
          'Usa NaN Builders, Claude, OpenAI o un endpoint personalizado',
          'Conserva el modelo sugerido o cambia su identificador',
          'Un comentario que se actualiza; sin permisos para subir código',
        ],
      },
      {
        icon: 'discipline',
        title: 'Disciplina de ingeniería',
        desc: 'Los hábitos que mantienen sano el código.',
        items: [
          'domain-modeling y codebase-design',
          'tdd — red / green / refactor',
          'bug-diagnosis con bucle de reproducción',
          'research contra fuentes primarias',
          'live-docs para documentación compatible con la versión',
        ],
      },
      {
        icon: 'shield',
        title: 'Release y evidencia',
        desc: 'Nunca digas “publicado” sin pruebas.',
        items: [
          'project-profile y project-release',
          'compuertas con release-checklist',
          'frontend-release y backend-release',
          'deploy-evidence antes del “listo”',
        ],
      },
      {
        icon: 'plug',
        title: 'Integración y producto',
        desc: 'Donde los agentes tocan el mundo real.',
        items: [
          'mcp-debugging con evidencia en vivo',
          'client-copy-review y chequeo bilingüe',
          'a11y-auditor (WCAG 2.2)',
          'design-expert y design-system-docs',
        ],
      },
      {
        icon: 'book',
        title: 'Wiki de conocimiento',
        desc: 'Un cerebro vivo y consultable del proyecto.',
        items: [
          'wiki-init — crea el vault',
          'wiki-query — responde desde el índice',
          'wiki-sync — actualiza desde diffs',
          'wiki-forge — ingiere material fuente',
        ],
      },
      {
        icon: 'layers',
        title: 'Perfiles de proyecto',
        desc: 'Núcleo genérico, reglas del proyecto opcionales.',
        items: [
          'Topología del repo y proceso de release',
          'Rutas de smoke-test y política de versiones',
          'Reglas de i18n y restricciones de copy',
          'Packs de lenguaje/runtime: JavaScript, TypeScript, PHP, Node.js, Python, Go y Rust',
          'Packs de frameworks/build: Angular, Laravel, React/Vite, Next.js, NestJS y FastAPI',
          'Guías MCP y Live Docs versionado; Context sigue siendo opcional',
        ],
      },
    ],
  },
  install: {
    eyebrow: 'Instalación',
    title: 'Funcionando con un solo comando',
    subtitle:
      'Instala con Homebrew, npm o curl y apunta ShipFrame al agente que usas: Claude Code, Codex CLI, OpenCode o cualquier agente compatible con AGENTS.md.',
    trackers:
      'Independiente del tracker: GitHub Issues por defecto; GitLab, Jira, Linear y ClickUp son opcionales — ClickUp ya no es obligatorio.',
    guidesLead:
      '¿Primera vez? Sigue la guía rápida de 5 minutos o la guía de instalación por agente.',
    reviewGuide: {
      title: 'Opcional: activa la revisión IA en cada PR/MR',
      intro:
        'Con ShipFrame instalado, activa un revisor IA que detecta GitHub Actions o GitLab CI desde el remoto del repositorio. Elige proveedor y modelo; el comentario de revisión se actualiza cuando cambia el PR/MR. Requiere secretos de CI.',
      toggle: 'Mostrar los 4 pasos de configuración',
      readmeLabel: 'Guía completa del revisor IA en el README',
      steps: [
        {
          title: 'Ejecuta el setup en la raíz del repositorio',
          desc: 'ShipFrame lee origin para elegir GitHub Actions o GitLab CI; el agente objetivo (Codex, Claude, OpenCode, etc.) se elige aparte.',
          code: 'shipframe install --codex --pr-review nan-builders',
        },
        {
          title: 'Elige proveedor y modelo',
          desc: 'Conserva el modelo sugerido o cámbialo con --pr-review-model. NaN Builders usa glm5.3-flash por defecto; el nivel premium permite elegir glm5.3.',
          code: 'shipframe install --codex --pr-review nan-builders --pr-review-model glm5.3',
        },
        {
          title: 'Añade secretos de CI en la plataforma',
          desc: 'Configura SF_REVIEW_API_KEY como secreto. GitLab también requiere SF_REVIEW_GITLAB_TOKEN (token de proyecto, scope api, rol Reporter) como variable CI/CD enmascarada.',
        },
        {
          title: 'Abre un PR o MR de un colaborador de confianza',
          desc: 'Confirma los archivos generados en la rama base y luego abre una solicitud del mismo repositorio. Se omiten los forks; el job solo comenta y nunca sube código. En GitLab, la configuración CI de la rama fuente se ejecuta solo para colaboradores de confianza.',
        },
      ],
    },
    tabs: [
      {
        id: 'brew',
        label: 'Homebrew',
        code: 'brew tap juanitourquiza/shipframe\nbrew install shipframe\nshipframe install --claude   # o --codex, --opencode, --agents, --all\nshipframe install --doctor',
      },
      {
        id: 'curl',
        label: 'Una línea',
        code: 'curl -fsSL https://raw.githubusercontent.com/juanitourquiza/shipframe/main/install.sh | bash',
      },
      {
        id: 'npx',
        label: 'npx',
        code: 'npx shipframe install --claude   # o --codex, --opencode, --agents, --all\nnpx shipframe --version',
      },
      {
        id: 'hermes',
        label: 'Plugin Hermes',
        code: 'hermes plugins install shipframe\n# alternativa desde el repo: hermes plugins install juanitourquiza/shipframe',
      },
      {
        id: 'herdr',
        label: 'Plugin Herdr',
        code: 'herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes',
      },
      {
        id: 'clone',
        label: 'Clon local',
        code: 'git clone https://github.com/juanitourquiza/shipframe ~/tools/shipframe\ncd ~/tools/shipframe\n./install.sh --all\n./install.sh --repair --all\n./install.sh --uninstall --all --yes',
      },
    ],
    copy: 'Copiar',
    copied: '¡Copiado!',
    targetsTitle: 'Úsalo desde tu skills picker',
    targetsHead: {
      tool: 'Herramienta',
      skills: 'Discovery después de instalar',
      orchestration: 'Ejecuta un workflow',
    },
    targets: [
      {
        tool: 'Claude Code',
        skills: 'Namespace del plugin',
        orchestration: '/shipframe:code-review',
      },
      { tool: 'Codex CLI', skills: 'Picker /skills', orchestration: '$code-review' },
      {
        tool: 'Plugin ChatGPT/Codex',
        skills: 'Plugin público curado',
        orchestration: 'Abrir plugin en ChatGPT',
      },
      {
        tool: 'OpenCode',
        skills: 'Discovery nativo de skills',
        orchestration: 'Herramienta skill de OpenCode',
      },
      {
        tool: 'Hermes Agent',
        skills: 'Plugin nativo',
        orchestration: 'shipframe:<skill>',
      },
      {
        tool: 'Plugin Herdr',
        skills: 'Instalación Herdr separada',
        orchestration: 'Superficie de workflow en workspaces/panes',
      },
      {
        tool: 'Agentes compatibles con AGENTS.md (Cursor, Gemini CLI, GitHub Copilot, Windsurf, Cline)',
        skills: '~/.agents/skills con --agents',
        orchestration: 'Agent Skills / AGENTS.md',
      },
    ],
    note: 'Discovery nativo, sin lock-in: el repositorio de ShipFrame en GitHub incluye 30+ skills y packs de tecnología opcionales; Homebrew instala el toolkit estable etiquetado. El plugin Hermes Agent se instala desde el catálogo con hermes plugins install shipframe (alternativa desde el repo: hermes plugins install juanitourquiza/shipframe). El plugin Herdr se instala por separado con herdr plugin install, y el plugin ChatGPT/Codex empaqueta 24 workflows curados para uso público. ShipFrame también puede combinarse opcionalmente con Caveman para respuestas internas más concisas. Live Docs usa las versiones de dependencias del lockfile; si está conectado, Context MCP puede ofrecer documentación compatible. init-project puede sugerir su configuración según el stack detectado, pero nunca instala Context ni edita la configuración del host. La documentación oficial versionada sigue siendo la alternativa.',
  },
  proof: {
    eyebrow: 'Pruebas antes de prometer',
    title: 'Ejecuta comandos de verificación antes de decir listo',
    subtitle:
      'ShipFrame mantiene los claims públicos atados a evidencia. La skill opcional proof-runner lee checklists con comandos Verify explícitos, ejecuta solo comandos aprobados y reporta exactamente qué pasó.',
    commandsTitle: 'Qué valida proof-runner',
    commands: [
      {
        title: 'Comandos explícitos',
        desc: 'Los pasos del checklist usan Verify: `comando` para que el agente sepa qué prueba exacta debe ejecutar.',
      },
      {
        title: 'Dry-run primero',
        desc: 'Los comandos se listan antes de ejecutarse, con aprobación separada para deploys riesgosos, proveedores pagos, emails o mutaciones de producción.',
      },
      {
        title: 'Solo exit-zero cuenta',
        desc: 'Un paso se marca como probado solo si el comando termina en 0; los fallos y pasos sin Verify quedan visibles.',
      },
    ],
    useCasesTitle: 'Dónde ayuda',
    useCases: [
      {
        title: 'Cambios de alto riesgo',
        desc: 'Haz explícita la verificación antes de tocar flujos frágiles o rutas visibles para clientes.',
      },
      {
        title: 'Releases',
        desc: 'Combina proof-runner con release-checklist y deploy-evidence para separar pruebas locales de evidencia desplegada.',
      },
      {
        title: 'Trabajo de cliente',
        desc: 'Muestra qué pasos solicitados fueron verificados sin inventar métricas de adopción o uso.',
      },
    ],
    disclaimer:
      'El CLI, los plugins y el servidor MCP de ShipFrame no recolectan telemetría, analítica ni datos de usuarios (ver PRIVACY.md); este sitio usa Google Analytics 4 para contar visitas y clics. Las métricas privadas pueden quedarse en dashboards privados; el copy público debe citar pruebas concretas en lugar de números volátiles de alcance.',
  },
  audience: {
    eyebrow: 'Para quién es',
    title: 'Hecho para equipos que se toman en serio publicar',
    subtitle:
      'ShipFrame encaja con cómo ya trabajan los equipos reales — tickets, ramas y pull requests.',
    items: [
      {
        icon: 'ticket',
        title: 'Equipos guiados por tickets',
        desc: 'Trabaja desde tickets, ramas de Git y PRs/MRs con agentes que respetan el flujo.',
      },
      {
        icon: 'compass',
        title: 'Devs que quieren disciplina',
        desc: 'Ayuda de agentes sin vibe coding — cada paso es explícito y revisable.',
      },
      {
        icon: 'check',
        title: 'Proyectos que exigen pruebas',
        desc: 'Requiere evidencia de release exacta antes de dar por completo cualquier cambio.',
      },
      {
        icon: 'grid',
        title: 'Equipos multi-proyecto',
        desc: 'Comparte un núcleo genérico y añade perfiles específicos por repo.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Preguntas, respondidas',
    subtitle: 'Todo lo que necesitas saber antes de instalar ShipFrame.',
    items: [
      {
        q: '¿Qué es ShipFrame?',
        a: 'ShipFrame es un toolkit open source de flujos de trabajo de IA. Le da a los agentes de IA un ciclo de entrega repetible — skills reutilizables, workflows de agentes, plantillas y perfiles de proyecto — para que los equipos planifiquen, prueben y publiquen cambios con disciplina en lugar de prompting improvisado.',
      },
      {
        q: '¿Qué herramientas de IA soporta ShipFrame?',
        a: 'ShipFrame funciona con Claude Code (agentes y hooks gestionados por el plugin), Codex CLI (tabla de routing en AGENTS.md sin modificar tu config.toml), el plugin público ChatGPT/Codex (24 workflows curados), OpenCode (skills enlazados y agentes convertidos que heredan tu modelo global/default salvo que lo sobrescribas), Hermes Agent (plugin nativo con entradas de solo lectura shipframe:<skill>) y Herdr como plugin local separado. Los agentes que leen AGENTS.md o Agent Skills — como Cursor, Gemini CLI, GitHub Copilot, Windsurf y Cline — se cubren con el target genérico --agents, que instala en ~/.agents/skills. Una instalación del toolkit base puede apuntar a una, varias o todas las herramientas de agente soportadas; Hermes y Herdr usan sus propios comandos de instalación de plugin.',
      },

      {
        q: '¿Las skills de ShipFrame aparecen en /skills?',
        a: 'Sí en Codex después de shipframe install --codex: abre /skills y ejecuta workflows con $code-review, $plan-expert y las demás skills instaladas. Claude Code usa el namespace /shipframe:<skill>, por ejemplo /shipframe:code-review. ChatGPT puede abrir el plugin público curado, OpenCode las carga con su herramienta nativa skill después de shipframe install --opencode, y Hermes registra las mismas skills como shipframe:<skill>.',
      },
      {
        q: '¿ShipFrame es gratis y open source?',
        a: 'Sí. ShipFrame se publica bajo la licencia permisiva MIT y es de uso libre en proyectos personales y comerciales. El material de terceros conserva sus notas originales.',
      },
      {
        q: '¿Cómo instalo ShipFrame?',
        a: 'Ejecuta el instalador de una línea con curl, instala el toolkit base con Homebrew (brew tap juanitourquiza/shipframe && brew install shipframe), usa npx shipframe install --<target> sin Homebrew, o clona el repositorio y corre ./install.sh con --claude, --codex, --opencode, --agents o --all. Consulta la versión instalada con shipframe --version y actualiza con shipframe upgrade (o brew upgrade shipframe). Instala el plugin Hermes Agent desde el catálogo con hermes plugins install shipframe (alternativa desde el repo: hermes plugins install juanitourquiza/shipframe). Instala la superficie Herdr por separado con herdr plugin install juanitourquiza/shipframe/herdr-plugin --yes; docs: https://github.com/juanitourquiza/shipframe/blob/main/docs/install.md#herdr-local-workflow-plugin. Valida de forma segura con --doctor --repo-only, restaura archivos gestionados con --repair y elimina artefactos de ShipFrame con --uninstall.',
      },
      {
        q: '¿Cómo activo el revisor opcional con IA para PR/MR?',
        a: 'Desde la raíz del repositorio Git, ejecuta `shipframe install --codex --pr-review nan-builders`. ShipFrame detecta GitHub Actions o GitLab CI desde origin; si hace falta, indica `--pr-review-platform github|gitlab`. Elige proveedor y cambia el modelo sugerido con `--pr-review-model <model-id>`. Lleva los archivos generados a la rama base y agrega `SF_REVIEW_API_KEY` como secreto CI. GitLab también requiere `SF_REVIEW_GITLAB_TOKEN` como variable CI/CD enmascarada. Se omiten PRs/MRs de forks; el revisor solo comenta y nunca sube código. La configuración CI del branch fuente en GitLab puede acceder a secretos: actívalo solo para contribuidores de confianza.',
        links: [
          {
            label: 'Ejemplo de workflow GitHub',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/.github/workflows/shipframe-review.yml',
          },
          {
            label: 'Plantilla GitLab CI',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/templates/pr-review/shipframe-review.gitlab.yml.tmpl',
          },
          {
            label: 'Guía completa en el README',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/docs/pr-review.md',
          },
        ],
      },
      {
        q: '¿Qué es Live Docs?',
        a: 'Live Docs es una skill opcional que consulta documentación compatible con la versión de la dependencia antes de cambiar una API externa. ShipFrame recomienda Context MCP para docs locales y versionadas, pero instalación y doctor solo lo detectan, imprimen comandos y continúan normalmente sin instalar herramientas ni editar configuración MCP.',
      },
      {
        q: '¿Tengo que cambiar mi flujo de trabajo actual?',
        a: 'No. ShipFrame está diseñado en torno a tickets, ramas de Git y pull/merge requests — la forma en que ya trabajan la mayoría de los equipos. Adoptas solo las skills que quieras y el comportamiento específico del proyecto queda en perfiles opcionales.',
      },
      {
        q: '¿Necesito ClickUp o un gestor de tareas específico?',
        a: 'No. Los workflows de ShipFrame no dependen de un tracker. GitHub Issues es el predeterminado; GitLab, Jira, Linear y ClickUp son integraciones opcionales, y ClickUp ya no es obligatorio.',
      },
      {
        q: '¿Funciona con GitHub y GitLab?',
        a: 'Sí. ShipFrame cierra el ciclo con Draft Pull Requests en GitHub (con la CLI gh) y Draft Merge Requests en GitLab (con la CLI glab). La skill create-pr detecta el proveedor automáticamente desde tu remoto origin.',
      },
      {
        q: '¿Qué son los perfiles de proyecto?',
        a: 'Los perfiles de proyecto mantienen las reglas específicas fuera del núcleo genérico. Un repo se adhiere con shipframe.profile.md o .shipframe/profile.md para definir proceso de release, rutas de smoke-test, política de versiones, reglas de i18n y chequeos de integración.',
      },
      {
        q: '¿ShipFrame necesita un sistema de memoria?',
        a: 'No. Engram es un complemento opcional recomendado para conservar memoria entre sesiones. ShipFrame también ofrece memoria Markdown del repo para colaborar con GitHub: tú decides si inicializarla y si abrir un Draft PR con archivos revisados. No publica nada sin que apruebes explícitamente el Draft PR, nunca hace merge automático y no requiere Engram ni memoria GitHub.',
      },
    ],
  },
  cta: {
    title: 'Dale a tus agentes de IA un proceso digno de confianza',
    subtitle:
      'Instala ShipFrame o abre el plugin curado de ChatGPT/Codex, y convierte cada petición en un plan, un cambio verificado y evidencia real de release y documentación opcional compatible con las versiones de las librerías.',
    primary: 'Empezar ahora',
    secondary: 'Leer la documentación',
    plugin: 'Abrir plugin ChatGPT',
  },
  footer: {
    tagline: 'Flujos de trabajo de IA para equipos que planifican, prueban y publican.',
    madeBy: 'Hecho por',
    madeByName: 'hackeruna',
    contact: 'Contacto',
    columns: [
      {
        title: 'Producto',
        links: [
          { label: 'Ciclo', href: '#lifecycle' },
          { label: 'Funciones', href: '#features' },
          { label: 'Instalación', href: '#install' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
      {
        title: 'Guías',
        links: [
          { label: 'Guía rápida', href: '/es/quickstart/' },
          { label: 'Instalación por agente', href: '/es/agents/' },
          { label: 'Comparar', href: '/es/compare/' },
        ],
      },
      {
        title: 'Recursos',
        links: [
          {
            label: 'Repositorio en GitHub',
            href: 'https://github.com/juanitourquiza/shipframe',
            external: true,
          },
          {
            label: 'README y docs',
            href: 'https://github.com/juanitourquiza/shipframe#readme',
            external: true,
          },
          {
            label: 'Plugin ChatGPT',
            href: 'https://chatgpt.com/plugins/plugins_6a88e6256bb48191a343d39dace5e05c',
            external: true,
          },
          {
            label: 'Releases',
            href: 'https://github.com/juanitourquiza/shipframe/releases',
            external: true,
          },
          {
            label: 'Licencia MIT',
            href: 'https://github.com/juanitourquiza/shipframe/blob/main/LICENSE',
            external: true,
          },
        ],
      },
    ],
    rights: 'Todos los derechos reservados.',
    license: 'Publicado bajo la licencia MIT.',
  },
};
