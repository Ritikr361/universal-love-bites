export function PageHead({ kicker, title, lead }: { kicker?: string; title: string; lead?: string }) {
  return (
    <section className="bg-porcelain border-b border-line">
      <div className="wrap py-12 md:py-16 grid gap-4">
        {kicker && <p className="kicker">{kicker}</p>}
        <h1 className="!text-[clamp(2.4rem,5vw,3.8rem)] max-w-[20ch]">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
