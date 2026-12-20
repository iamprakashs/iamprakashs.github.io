export const profile = {
  name: 'Prakash Samanta',
  role: 'Technical Lead · Software Engineer',
  tagline: 'I lead teams building backend systems and AI products, and I still write a lot of the code.',
  email: 'prakashsamanta365@gmail.com',
  github: 'prakashsam25',
}

export const links = [
  { label: 'GitHub', href: `https://github.com/${profile.github}`, icon: 'github' },
  { label: 'Research notes', href: 'https://github.com/prakashsam25/commerce-frontiers', icon: 'notes' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
] as const

export const about = [
  'I am a technical lead and software engineer. I design and build backend services, lead the team that ships them, and increasingly put AI into the products we build, from agents and retrieval to the evaluations that decide whether a new version is good enough to release.',
  'Most of my days go into conversational shopping assistants: the services behind them, search that understands what a shopper means, replies that never invent a fact, and traces that explain every decision. I care about the unglamorous parts, clear interfaces, limits written in code, and tests that reproduce a bug before it is fixed, because that is what makes software useful outside a demo.',
  'Lately I have been writing about a stranger question: what changes when the buyer is an agent too.',
]

const notes = 'https://github.com/prakashsam25/commerce-frontiers/blob/main/posts'
const lab = 'https://github.com/prakashsam25/commerce-frontiers-lab/blob/main/results'

export const research = [
  {
    title: "When your shopping agent haggles with the store's agent",
    idea: 'Buyer and seller agents negotiate every deal, and fixed prices may not survive.',
    finding: 'The honest buyer agent opened at its full budget in every negotiation and agreed to deals above budget in 12 of 15.',
    note: `${notes}/01-agent-to-agent-negotiation.md`,
    experiment: `${lab}/e01_negotiation.md`,
  },
  {
    title: 'The website that builds itself for every shopper',
    idea: "Store pages generated in real time for each shopper's intent.",
    finding: 'Generated pages won 77% of comparisons, but the judge picked whichever page it saw first, so the result is weak evidence.',
    note: `${notes}/02-generated-storefronts.md`,
    experiment: `${lab}/e02_storefront.md`,
  },
  {
    title: 'Know your agent: trust when the buyer is a machine',
    idea: 'Identity, spending mandates, reputation and liability for AI buyers.',
    finding: 'A mandate checker blocked every rule break, yet 83% of manipulated listings that stayed within the rules got through.',
    note: `${notes}/03-know-your-agent.md`,
    experiment: `${lab}/e03_know_your_agent.md`,
  },
  {
    title: 'Buying before you ask',
    idea: 'Agents that predict needs and act within limits you set.',
    finding: 'Auto-ordering everything arrived on time 48% of the time; ordering only very regular items reached 82%, but covered 13% of items.',
    note: `${notes}/04-proactive-shopping.md`,
    experiment: `${lab}/e04_proactive.md`,
  },
  {
    title: 'AI hosts that sell around the clock',
    idea: 'Generated live-stream sellers in every language, at every hour.',
    finding: '93% of answers were correct at 1.2 seconds each, but the host told a viewer an out-of-stock product was available.',
    note: `${notes}/05-ai-live-stream-sellers.md`,
    experiment: `${lab}/e05_live_host.md`,
  },
  {
    title: "Predicting demand for products that don't exist yet",
    idea: 'Simulated consumer panels to test products before they are made.',
    finding: 'The synthetic panel passed the usual sanity checks, but its personas hardly disagreed with each other, which real shoppers do.',
    note: `${notes}/06-demand-for-products-that-do-not-exist.md`,
    experiment: `${lab}/e06_synthetic_panel.md`,
  },
  {
    title: 'The shopping agent that works only for you',
    idea: "Private on-device agents that keep shopper data off every store's servers.",
    finding: 'The local agent met every constraint in 9 of 10 requests and shared no personal details; a store assistant with the full profile managed 4 of 10.',
    note: `${notes}/07-private-on-device-shopping-agents.md`,
    experiment: `${lab}/e07_private_agent.md`,
  },
]

export const lessons = [
  { title: 'Rules in a prompt are not enforced', body: 'Agents broke budgets, mandates and allergy constraints they had been given. A few lines of ordinary code checking the same rules never did.' },
  { title: 'Code catches rule breaks, not manipulation', body: 'A listing with a hidden note for AI agents was chosen 83% of the time when it stayed inside the rules, and the checker passed it.' },
  { title: 'Small models make unreliable judges', body: 'They favoured whichever answer they saw first and failed correct ones. Evaluation needs rules, a much stronger model, or people.' },
]

export type Contribution = {
  repo: string
  title: string
  url: string
  merged: number
  open: number
}

export const fallbackContributions: Contribution[] = [
  { repo: 'OWASP/legacy2mcp', title: 'IBM Db2 LUW, Firebird and SAP SQL Anywhere database dialects', url: 'https://github.com/OWASP/legacy2mcp/pulls?q=author%3Aprakashsam25', merged: 3, open: 0 },
  { repo: 'narwhals-dev/narwhals', title: 'Keep null values in DuckDB unpivot', url: 'https://github.com/narwhals-dev/narwhals/pulls?q=author%3Aprakashsam25', merged: 1, open: 0 },
  { repo: 'pytest-dev/pyfakefs', title: 'Add fake implementations of os.pread and os.pwrite', url: 'https://github.com/pytest-dev/pyfakefs/pulls?q=author%3Aprakashsam25', merged: 1, open: 0 },
  { repo: 'sillsdev/appbuilder-pwa', title: 'Polyfill Array.toSorted for older Safari', url: 'https://github.com/sillsdev/appbuilder-pwa/pulls?q=author%3Aprakashsam25', merged: 1, open: 0 },
  { repo: 'Nayjest/ai-microcore', title: 'Repair Gemma JSON key artifacts', url: 'https://github.com/Nayjest/ai-microcore/pulls?q=author%3Aprakashsam25', merged: 1, open: 0 },
  { repo: 'bitwarden/clients', title: 'Fill the phone number into fields with a tel autocomplete value', url: 'https://github.com/bitwarden/clients/pulls?q=author%3Aprakashsam25', merged: 0, open: 1 },
  { repo: 'dask/dask', title: 'Handle missing values when combining Series min/max results', url: 'https://github.com/dask/dask/pulls?q=author%3Aprakashsam25', merged: 0, open: 1 },
  { repo: 'scylladb/python-driver', title: 'Scheduler drains callbacks when the executor rejects work', url: 'https://github.com/scylladb/python-driver/pulls?q=author%3Aprakashsam25', merged: 0, open: 1 },
]

export const toolbox = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'SQL'] },
  { group: 'Backend', items: ['APIs', 'Services', 'Databases', 'System design'] },
  { group: 'AI', items: ['LLM APIs', 'LangGraph', 'MCP', 'Retrieval', 'PyTorch', 'vLLM'] },
  { group: 'Reliability', items: ['Testing', 'Evals', 'Langfuse', 'Guardrails'] },
]
