/** A section heading of the quote page, written like the others on the site: small line, serif title, its end in blue. */
export default function SectionHead({ eyebrow, title, accent, sub, center = false }: { eyebrow: string; title: string; accent: string; sub?: string; center?: boolean }) {
  return (
    <div className={center ? 'text-center max-w-3xl mx-auto mb-10 lg:mb-14' : ''}>
      <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
        <span className="w-8 h-px bg-star-blue"></span>
        <span className="text-star-blue font-bold uppercase tracking-[0.2em] text-xs">{eyebrow}</span>
        {center && <span className="w-8 h-px bg-star-blue"></span>}
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight leading-[1.15] text-balance">
        {title} <span className="text-star-blue">{accent}</span>
      </h2>
      {sub && <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">{sub}</p>}
    </div>
  );
}
