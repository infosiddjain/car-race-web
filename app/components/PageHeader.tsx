export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-3xl px-5 py-16 text-center sm:py-20">
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        {children ? <div className="mt-4 text-dim">{children}</div> : null}
      </div>
    </section>
  );
}
