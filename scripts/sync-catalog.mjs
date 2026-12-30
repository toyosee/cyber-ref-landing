// Refreshes src/data/catalog.json from a local checkout of the CyberRef app.
//   npm run sync -- ../cyberref
// Only what the site shows is copied. Scenario commands and guide text stay in the app.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parse } from 'yaml'

const dataDir = join(resolve(process.argv[2] ?? '../cyberref'), 'internal/data')
const load = (dir) =>
  readdirSync(join(dataDir, dir))
    .filter((file) => file.endsWith('.yaml'))
    .sort()
    .map((file) => parse(readFileSync(join(dataDir, dir, file), 'utf8')))

const isSample = (c) => c.desc && !c.danger && c.cmd.length < 70

const categories = load('yaml')
  .sort((a, b) => a.number - b.number)
  .map((category) => {
    const commands = category.commands.filter((c) => c.cmd?.trim())
    return {
      id: category.id.replace(/^\d+-/, ''),
      title: category.title
        .replace('(kali)', '(Kali)')
        .replace('Iptables', 'iptables')
        .replace('Virtualbox', 'VirtualBox'),
      count: commands.length,
      samples: commands.filter(isSample).slice(0, 4).map(({ cmd, desc }) => ({ cmd, desc })),
    }
  })

const scenarios = load('scenarios').map((s) => ({
  id: s.id,
  title: s.title,
  subtitle: s.subtitle,
  phase: s.kill_chain_phase,
  defensive: ['Detection', 'Hardening'].includes(s.kill_chain_phase),
  tactic: s.mitre_tactic,
  technique: s.mitre_technique,
  mitreUrl: s.mitre_url,
  impact: s.cia_impact,
  difficulty: s.difficulty,
  time: s.estimated_time,
  overview: s.scenario.trim().split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ')),
  prerequisites: s.prerequisites ?? [],
  steps: s.steps.map(({ title, rationale }) => ({ title, rationale })),
  defense: s.defense,
  references: s.references ?? [],
  sigmaRules: s.sigma_rules ?? [],
  logSources: s.log_sources?.length ?? 0,
  siemQueries: s.siem_queries?.length ?? 0,
  purpleNotes: Boolean(s.purple_team_notes),
}))

const guides = load('guides').map((g) => ({
  id: g.id,
  title: g.title,
  subtitle: g.subtitle,
  checked: g.checked,
  items: g.items.map(({ code, title }) => ({ code, title })),
}))

const questions = load('quiz').flat()
const quizTopics = [...new Set(questions.map((q) => q.topic))]

const commandCount = categories.reduce((sum, c) => sum + c.count, 0)
const json = JSON.stringify({ commandCount, categories, scenarios, guides, quizTopics }, null, 1)
// The site uses icons, never emoji.
writeFileSync('src/data/catalog.json', json.replace(/\p{Extended_Pictographic}\uFE0F?\s*/gu, '') + '\n')
console.log(`${commandCount} commands, ${categories.length} categories, ${scenarios.length} scenarios, ${guides.length} guides, ${questions.length} quiz questions`)
