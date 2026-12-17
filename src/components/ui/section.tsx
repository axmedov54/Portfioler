type Props = { id: string; title: string; intro?: string; children: React.ReactNode };

export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell relative py-20 lg:py-32">
      <header className="mb-10 lg:mb-16">
        <h2 id={`${id}-title`} className="display section-title max-w-[16ch]">{title}</h2>
        {intro && <p className="mt-4 max-w-[38rem] text-lg text-muted">{intro}</p>}
      </header>
      {children}
    </section>
  );
}
