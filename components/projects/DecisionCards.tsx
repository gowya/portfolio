import type { Decision } from '@/lib/types'

// The design choices behind a case study, shown right under its cover
export default function DecisionCards({ title, decisions }: { title: string; decisions: Decision[] }) {
  return (
    <section>
      <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-6">{title}</h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {decisions.map((decision) => (
          <li key={decision.title} className="bg-bg-card border border-border rounded-2xl p-6">
            <h3 className="font-display font-semibold text-lg text-text leading-snug mb-2">{decision.title}</h3>
            <p className="text-muted leading-relaxed">{decision.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
