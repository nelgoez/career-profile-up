'use client';

import { useLocale } from '@/lib/locale-context';

interface ExperienceEntry {
  role: string
  company: string
  period: string
  details: string[]
}

const EXPERIENCE: Record<'en' | 'es', ExperienceEntry[]> = {
  en: [
    {
      role: 'SDET — Quality Engineering',
      company: 'Newfold Digital (Florida, USA)',
      period: 'Aug 2021 – Jan 2026',
      details: [
        'Migrated the legacy suite from Protractor/JS to Cucumber (over WebdriverIO), then re-platformed it to Robot Framework + Python across multiple product lines',
        'Refactored the Cucumber suite on my own initiative — regression from 3.5–6 h to ~1:45–2 h (~60%) while trimming ~600–630 → ~430–440 cases',
        'Validated schemas, statuses, data structures and interaction results across SQL/MySQL/NoSQL during the migration to Oracle Cloud Infrastructure (OCI) — via DBeaver, direct DB connections and APIs',
        'Kicked off the Robot Framework → Playwright migration initiative (2nd half 2025) — UI E2E POCs with page objects, API testing POCs, framework comparison and migration plan',
        'Managed CI/CD pipelines on Jenkins over Bitbucket with Jira + Zephyr test management',
        'Collaborated with distributed US/India teams on quality strategy and release sign-off',
      ],
    },
    {
      role: 'Agentic QA Engineer',
      company: 'UPEX Galaxy',
      period: 'Jan 2026 – Oct 2026',
      details: [
        'Built the Agentic QA Boilerplate (KATA + Playwright + TypeScript) — open-source framework shipped with a create-agentic-qa scaffolder, 20+ agent skills, a full Xray CLI, and 7 MCP integrations',
        'Orchestrated the full Stage 0→6 QA lifecycle: shift-left testing → sprint testing → test documentation → test automation → regression GO/NO-GO',
        'QA\'d UPEX\'s Bunkai TMS and the now-archived diploma tracking platform — E2E Playwright, API (45+ endpoints), accessibility (axe-core), multi-role auth',
        'CI/CD quality gates across GitHub Actions workflows — Allure dashboards auto-deployed on every run',
        'Jira/Xray traceability via @atc decorators and a 13-command Xray CLI for automated case sync',
        'Evaluated through UPEX\'s Agentic QA DOJO program',
      ],
    },
    {
      role: 'Over-the-Phone Interpreter (EN ↔ ES)',
      company: 'LanguageLine Solutions (contract via Epicus Corporate)',
      period: 'Oct 2026 – Present',
      details: [
        'Provide real-time EN↔ES interpretation for US callers across healthcare, insurance, banking and emergency verticals — trained and certified through LanguageLine\'s technical levels L1–L4 (general, healthcare, financial); L5 legal out of scope',
        'Completed paid core training + 70 h of mentoring on LanguageLine platforms (ONIS, ISA, MCO) under HIPAA/PHI, privacy and code-of-ethics compliance',
        'Deliver meaning-by-meaning interpretation under strict accuracy, latency and protocol standards in live, zero-prep, high-stakes conversations',
        'Keep C1 English operational daily with US-based clients while staying sharp on US healthcare/financial domain vocabulary and real-time communication',
      ],
    },
  ],
  es: [
    {
      role: 'SDET — Ingeniería de Calidad',
      company: 'Newfold Digital (Florida, USA)',
      period: 'Ago 2021 – Ene 2026',
      details: [
        'Migré la suite legacy de Protractor/JS a Cucumber (sobre WebdriverIO) y luego la replataformé a Robot Framework + Python en múltiples líneas de producto',
        'Refactoricé la suite de Cucumber por iniciativa propia — regresión de 3.5–6 h a ~1:45–2 h (~60%) reduciendo ~600–630 → ~430–440 casos',
        'Validé esquemas, estados, estructuras de datos y resultados de interacción en SQL/MySQL/NoSQL durante la migración a Oracle Cloud Infrastructure (OCI) — vía DBeaver, conexiones directas a DB y APIs',
        'Inicié la migración de Robot Framework a Playwright (2do semestre 2025) — POCs de E2E de UI con page objects, POCs de testing de API, comparación de frameworks y plan de migración',
        'Administré pipelines CI/CD en Jenkins sobre Bitbucket con gestión de tests en Jira + Zephyr',
        'Colaboré con equipos distribuidos US/India en estrategia de calidad y aprobación de releases',
      ],
    },
    {
      role: 'Agentic QA Engineer',
      company: 'UPEX Galaxy',
      period: 'Ene 2026 – Oct 2026',
      details: [
        'Construí el Agentic QA Boilerplate (KATA + Playwright + TypeScript) — framework open-source con scaffolder create-agentic-qa, 20+ skills de agente, un CLI completo de Xray y 7 integraciones MCP',
        'Orquesté el ciclo de vida QA Stage 0→6 completo: shift-left testing → sprint testing → documentación de pruebas → automatización → regresión GO/NO-GO',
        'Hice QA de Bunkai TMS de UPEX y de su plataforma de seguimiento de diplomas, hoy archivada — E2E con Playwright, API (45+ endpoints), accesibilidad (axe-core), auth multi-rol',
        'Quality gates de CI/CD en workflows de GitHub Actions — dashboards Allure desplegados automáticamente en cada ejecución',
        'Trazabilidad Jira/Xray vía decoradores @atc y un CLI de Xray de 13 comandos para sincronización automatizada de casos',
        'Evaluado a través del programa Agentic QA DOJO de UPEX',
      ],
    },
    {
      role: 'Intérprete Telefónico (EN ↔ ES)',
      company: 'LanguageLine Solutions (contrato vía Epicus Corporate)',
      period: 'Oct 2026 – Presente',
      details: [
        'Interpretación EN↔ES en tiempo real para llamadas de EE. UU. en los verticales de salud, seguros, banca y emergencias — formación y certificación en los niveles técnicos L1–L4 de LanguageLine (general, salud, financiero); L5 legal fuera de alcance',
        'Completé el training pago inicial + 70 h de mentoring sobre las plataformas de LanguageLine (ONIS, ISA, MCO) bajo cumplimiento HIPAA/PHI, privacidad y código de ética',
        'Interpretación sentido a sentido bajo estándares estrictos de precisión, latencia y protocolo en conversaciones en vivo, sin preparación previa y de alta responsabilidad',
        'Mantengo mi inglés C1 operativo a diario con clientes de EE. UU. mientras afino vocabulario de dominio (salud/finanzas US) y comunicación en tiempo real',
      ],
    },
  ],
};

export function Timeline() {
  const { locale } = useLocale();
  const entries = EXPERIENCE[locale];
  return (
    <div className="space-y-8">
      {entries.map(exp => (
        <div key={exp.role} className="border-l-2 border-[var(--color-accent)] pl-6 py-2">
          <div className="text-sm text-[var(--color-text-muted)] mb-1">{exp.period}</div>
          <h3 className="text-lg font-semibold">{exp.role}</h3>
          <div className="text-[var(--color-accent)] mb-3">{exp.company}</div>
          <ul className="space-y-2 text-[var(--color-text-muted)] text-sm">
            {exp.details.map((d, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">•</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
