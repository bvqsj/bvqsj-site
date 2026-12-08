export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex flex-col leading-none">
      <span
        className={`font-serif text-[1.7rem] font-bold ${light ? "text-white" : "text-brand"}`}
      >
        Bien vivre
      </span>
      <span
        className={`mt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] ${light ? "text-white/70" : "text-brand"}`}
      >
        Quartier St-Jérôme
      </span>
    </span>
  );
}
