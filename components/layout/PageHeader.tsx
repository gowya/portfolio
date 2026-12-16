// Header shared by the index pages: Projects, Guides, Pricing
export default function PageHeader({ label, title, subtitle }: { label?: string; title: string; subtitle: string }) {
  return (
    <header className="relative page-header-bg pt-40 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        {label && <p className="section-label mb-4">{label}</p>}
        <h1 className="page-title text-balance max-w-5xl mb-4">{title}</h1>
        <p className="text-muted text-lg text-balance max-w-xl leading-relaxed">{subtitle}</p>
      </div>
      {/* Fades the reed background into the page */}
      <div className="absolute inset-x-0 bottom-0 h-20 pointer-events-none bg-gradient-to-b from-transparent to-bg" />
    </header>
  )
}
