'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useLocale } from '@/lib/locale-context';

export default function CVPage() {
  const { locale, ready, t } = useLocale();
  const router = useRouter();

  useEffect(() => {
    if (ready && locale === 'es') { router.replace('/cv/es'); }
  }, [ready, locale, router]);
  return (
    <main>
      <div className="mb-8 flex justify-between items-center">
        <Link href="/" className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-accent)]">
          {t('cv.back')}
        </Link>
        <button onClick={() => window.print()} className="px-4 py-2 rounded-lg bg-[var(--color-accent-strong)] text-white text-sm font-semibold hover:opacity-90 print-hidden">
          {t('cv.save-pdf')}
        </button>
      </div>

      <div className="cv-content max-w-3xl mx-auto p-8 md:p-12 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] print:border-none print:shadow-none">
        <header className="text-center mb-10 print:mb-8">
          <h1 className="text-3xl font-bold mb-2">Nahuel Leonardo Elias Gomez</h1>
          <p className="text-[var(--color-accent)] font-semibold mb-4">Senior QA Automation Engineer • SDET II • AI-Enhanced Quality Engineering</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-[var(--color-text-muted)]">
            <span>📍 Córdoba, Argentina</span>
            <span>📞 +54 351 380-8759</span>
            <span>✉️ gomeznahuel.le@gmail.com</span>
            <a href="https://linkedin.com/in/nelgoez" className="text-[var(--color-accent)]">💼 linkedin.com/in/nelgoez</a>
            <a href="https://github.com/nelgoez" className="text-[var(--color-accent)]">🐙 github.com/nelgoez</a>
            <a href="https://nelthor.com.ar" className="text-[var(--color-accent)]">🌐 nelthor.com.ar</a>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3 border-b border-[var(--color-border)] pb-2">Professional Summary</h2>
          <p className="text-[var(--color-text)] leading-relaxed">
            Senior QA Automation Engineer with 6 years in IT and 5+ years specializing in QA and test automation for SaaS platforms.
            Specialized in Playwright, TypeScript, Python, Cucumber, and Robot Framework with a strong track record of modernizing
            legacy suites, integrating tests into CI/CD pipelines, and driving shift-left quality culture. Recently focused on AI/LLM
            quality engineering — building agentic testing frameworks with KATA architecture, designing CI/CD quality gates with
            autonomous workflows, and combining traditional automation with AI-assisted test generation. Currently working as an
            Over-the-Phone Interpreter (EN↔ES) for LanguageLine Solutions, delivering real-time interpretation for US healthcare,
            insurance and banking clients — which keeps my English at a professional C1 level in live, high-stakes conversations.
            Fluent in English with extensive experience in distributed engineering teams.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3 border-b border-[var(--color-border)] pb-2">Core Competencies</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: 'Test Automation', items: 'Playwright (TypeScript — page objects, fixtures, API testing), Cucumber (over WebdriverIO), Robot Framework, Selenium WebDriver, WebdriverIO, Cypress, Protractor' },
              { label: 'Languages', items: 'TypeScript, JavaScript, Python, Node.js, SQL' },
              { label: 'API Testing', items: 'REST APIs, Microservices, Middleware validation, Postman, Automated API suites' },
              { label: 'CI/CD & Automation', items: 'Jenkins, GitHub Actions, Bitbucket — pipeline design, maintenance, quality gates' },
              { label: 'Infrastructure & Containers', items: 'Docker, Kubernetes (basic), AWS (familiar), sandbox environments' },
              { label: 'Monitoring & Observability', items: 'Kibana, Grafana, Allure Framework — dashboards, logging, runtime tracking' },
              { label: 'Data & Databases', items: 'SQL / MySQL / NoSQL validation, DBeaver, DBHub MCP' },
              { label: 'AI & Developer Tooling', items: 'Claude Code, GitHub Copilot, Cursor — AI-assisted testing, code review' },
              { label: 'Methodologies', items: 'Shift-Left Testing, KATA Architecture, Agile/Scrum, Test Plan Design, Risk-Based Testing' },
            ].map(cat => (
              <div key={cat.label} className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
                <h3 className="text-sm font-semibold text-[var(--color-accent)] mb-1">{cat.label}</h3>
                <p className="text-sm text-[var(--color-text)]">{cat.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4 border-b border-[var(--color-border)] pb-2">Professional Experience</h2>

          <div className="mb-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">Newfold Digital</h3>
                <p className="text-sm text-[var(--color-text-muted)]">Córdoba, Argentina</p>
              </div>
              <span className="text-sm text-[var(--color-text-muted)] whitespace-nowrap">Aug 2021 – Jan 2026 • 4 yrs 6 mos</span>
            </div>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-1">Software Development Engineer in Test II (SDET II) — Mar 2022 – Jan 2026</p>
            <ul className="space-y-2 text-sm text-[var(--color-text)] mb-4">
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                QA'd consumer-facing products at scale — NetworkSolutions.com, Bluehost.com — serving millions of users across hosting and small business platforms.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Refactored the legacy Cucumber (over WebdriverIO) suite on my own initiative — regression from 3.5–6 h to ~1:45–2 h (~60%) while trimming ~600–630 → ~430–440 cases.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Re-platformed the suite to Robot Framework + Python (~430 cases), shifting UI coverage to faster API/DB (headless) tests — runs under 1:30 h with equal coverage and higher precision.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Kicked off the next-generation automation initiative (2nd half 2025): evaluated Playwright as the successor to Robot Framework — UI E2E proof-of-concepts with page objects, API testing POCs, a technical framework comparison, and the migration plan for the suite.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Validated schemas, statuses, data structures and interaction results across SQL, MySQL and NoSQL during the migration from physical servers to Oracle Cloud Infrastructure (OCI) — via DBeaver, direct DB connections and APIs (mostly manual; a few promoted to regression).
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Designed test strategies across multiple product lines — functional, API, cross-browser, regression.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Embedded suites into CI/CD (Jenkins over Bitbucket) with Jira + Zephyr test management, and mentored peers on clean-code automation.
              </li>
            </ul>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-1">Software Development Engineer — Aug 2021 – Feb 2022</p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Led the initial migration of the legacy 600+ case suite from Protractor/JS to Cucumber (over WebdriverIO), standardizing the suite on a Page Object Model architecture.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Collaborated with DevOps and Dev teams to integrate testing earlier in the SDLC, reducing defects reaching production.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Built the foundation for the framework later re-platformed to Robot Framework + Python.
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">UPEX Galaxy</h3>
                <p className="text-sm text-[var(--color-text-muted)]">Remote, Argentina</p>
              </div>
              <span className="text-sm text-[var(--color-text-muted)] whitespace-nowrap">Jan 2026 – Oct 2026 • 9 mos</span>
            </div>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-1">Agentic QA Engineer (DOJO Program)</p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Built the Agentic QA Boilerplate — an open-source QA framework (KATA architecture, Playwright + TypeScript) shipped with a create-agentic-qa scaffolder, 20+ agent skills, a full Xray CLI, and 7 MCP integrations.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Orchestrated the Stage 0→6 QA lifecycle across agent skills: shift-left testing, sprint testing, test documentation, test automation, and regression GO/NO-GO.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                QA'd UPEX's Bunkai TMS and the now-archived diploma tracking platform — E2E Playwright suites, API testing (45+ endpoints), accessibility (axe-core), and multi-role authorization.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Designed CI/CD quality gates across GitHub Actions workflows — Allure dashboards auto-deployed to GitHub Pages on every run.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Implemented Jira/Xray test traceability with @atc decorators and a 13-command Xray CLI for automated test case synchronization.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Evaluated through UPEX's Agentic QA DOJO — peer-reviewed test architecture and CI/CD design on production-grade products.
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">
                  LanguageLine Solutions
                  <span className="font-normal text-[var(--color-text-muted)]">(contract via Epicus Corporate)</span>
                </h3>
                <p className="text-sm text-[var(--color-text-muted)]">Remote — contracted from Argentina</p>
              </div>
              <span className="text-sm text-[var(--color-text-muted)] whitespace-nowrap">Oct 2026 – Present</span>
            </div>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-1">Over-the-Phone Interpreter (EN ↔ ES)</p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Provide real-time EN↔ES interpretation for US callers across healthcare, insurance, banking and emergency verticals — trained and certified through LanguageLine's technical levels L1–L4 (general, healthcare, financial); L5 legal out of scope.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Completed paid core training + 70 h of mentoring on LanguageLine platforms (ONIS, ISA, MCO) under HIPAA/PHI, privacy and code-of-ethics compliance.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Deliver meaning-by-meaning interpretation under strict accuracy, latency and protocol standards in live, zero-prep, high-stakes conversations.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Keep C1 English operational daily with US-based clients while staying sharp on US healthcare/financial domain vocabulary and real-time communication.
              </li>
            </ul>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-semibold">Coderhouse</h3>
                <p className="text-sm text-[var(--color-text-muted)]">Argentina</p>
              </div>
              <span className="text-sm text-[var(--color-text-muted)] whitespace-nowrap">Jul 2021 – Feb 2022 • 8 mos</span>
            </div>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-2">Tutor — Backend Development (MERN Stack)</p>
            <p className="text-sm text-[var(--color-text)]">Delivered instruction and hands-on mentoring for Node.js, Express, MongoDB, and React coursework.</p>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold">Henry Bootcamp</h3>
            <p className="text-sm text-[var(--color-text-muted)] mb-1">Argentina (Academic)</p>
            <p className="text-sm text-[var(--color-accent)] font-medium mb-2">Full Stack Web Developer — Apr 2021 – Jun 2021</p>
            <ul className="space-y-2 text-sm text-[var(--color-text)]">
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Built a healthcare management system with React, Redux, Node.js, Supabase, Firebase — serving patients, doctors, and admin staff with role-based access and Material UI.
              </li>
              <li className="flex gap-2">
                <span className="text-[var(--color-accent)] mt-1">▸</span>
                Developed a single-page weather app consuming a global climate API — first end-to-end frontend project in React.
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3 border-b border-[var(--color-border)] pb-2">Education & Certifications</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">Full Stack Web Development</h3>
              <p className="text-sm text-[var(--color-text-muted)]">Henry Bootcamp • 2021</p>
              <p className="text-xs mt-1"><a href="/certificates/henry-full-stack.pdf" target="_blank" className="text-[var(--color-accent)]">View Certificate (PDF)</a></p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">EF SET English Certificate</h3>
              <p className="text-sm text-[var(--color-text-muted)]">C1 Advanced — EF International Language Centers</p>
              <p className="text-xs mt-1">
                Issued May 2021 ·
                <a href="https://cert.efset.org/JeCf4i" target="_blank" className="text-[var(--color-accent)]">Credential ID EF</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">Agentic Quality Analyst Engineer</h3>
              <p className="text-sm text-[var(--color-text-muted)]">UPEX Galaxy • 2026</p>
              <p className="text-xs mt-1">
                <a href="https://www.upexgalaxy.com/verify/UPEX-DOJOQUALITYENGINEER-2026-KE8HBJXR" target="_blank" className="text-[var(--color-accent)]">Verify ↗</a>
                <span className="mx-1">·</span>
                <a href="/certificates/Quality-Engineer-UPEX.pdf" target="_blank" className="text-[var(--color-accent)]">PDF</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">Jira & Xray — Test Management</h3>
              <p className="text-sm text-[var(--color-text-muted)]">UPEX Galaxy • 2026</p>
              <p className="text-xs mt-1">
                <a href="/certificates/Jira-Xray-UPEX.pdf" target="_blank" className="text-[var(--color-accent)]">View Certificate (PDF)</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">Agentic Quality Automation Engineer</h3>
              <p className="text-sm text-[var(--color-text-muted)]">UPEX Galaxy • 2026</p>
              <p className="text-xs mt-1">
                <a href="https://www.upexgalaxy.com/verify/UPEX-CERT-2026-E9BXXHB5" target="_blank" className="text-[var(--color-accent)]">Verify ↗</a>
                <span className="mx-1">·</span>
                <a href="/certificates/Agentic-Quality-Automation-Engineer-UPEX.pdf" target="_blank" className="text-[var(--color-accent)]">PDF</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">Playwright — Test Automation Expertise</h3>
              <p className="text-sm text-[var(--color-text-muted)]">UPEX Galaxy • 2026</p>
              <p className="text-xs mt-1">
                <a href="https://www.upexgalaxy.com/verify/UPEX-CERT-2026-V3VRACJC" target="_blank" className="text-[var(--color-accent)]">Verify ↗</a>
                <span className="mx-1">·</span>
                <a href="/certificates/Playwright-Test-Automation-Expertise-UPEX.pdf" target="_blank" className="text-[var(--color-accent)]">PDF</a>
              </p>
            </div>

            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)]">
              <h3 className="font-semibold text-sm">IA y Automatización de Flujos de Trabajo</h3>
              <p className="text-sm text-[var(--color-text-muted)]">Campus Virtual UNC</p>
              <p className="text-xs mt-1">
                Issued Jan 2026 ·
                <a href="https://drive.google.com/file/d/1T58Pd5MERetW6uM7lLd7h-Dl6vsyt-8f/view" target="_blank" className="text-[var(--color-accent)]">Credential ID YRtctId1Px</a>
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] md:col-span-2">
              <h3 className="font-semibold text-sm">LanguageLine Solutions — Technical Interpretation (L1–L4)</h3>
              <p className="text-sm text-[var(--color-text-muted)]">LanguageLine Solutions • 2026</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Levels L1–L4: general, healthcare & financial interpretation · Paid training + 70 h mentoring · HIPAA/PHI & code-of-ethics compliance</p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] md:col-span-2">
              <h3 className="font-semibold text-sm">How to Give Feedback People Can Actually Use</h3>
              <p className="text-sm text-[var(--color-text-muted)]">LinkedIn</p>
              <p className="text-xs mt-1">
                Issued Mar 2024 ·
                <a href="https://www.linkedin.com/learning/certificates/dc6760c072692cd97698842c34170c219bd160901797f378c6e0d5076767e324" target="_blank" className="text-[var(--color-accent)]">View Certificate</a>
              </p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Skills: Constructive Feedback, Interpersonal Communication</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3 border-b border-[var(--color-border)] pb-2">Languages</h2>
          <div className="flex gap-6">
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] flex-1">
              <h3 className="font-semibold text-sm">Spanish</h3>
              <p className="text-sm text-[var(--color-text-muted)]">Native</p>
            </div>
            <div className="p-4 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] flex-1">
              <h3 className="font-semibold text-sm">English</h3>
              <p className="text-sm text-[var(--color-text-muted)]">Advanced (C1) — daily professional use</p>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">Currently interpreting live for US healthcare & finance clients</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
