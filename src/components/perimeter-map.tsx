// Schéma indicatif du périmètre (art. 2 des statuts). Non à l'échelle.
export function PerimeterMap() {
  const verticals = [150, 210, 270, 330];
  const horizontals = [95, 135, 175, 215];

  return (
    <figure className="rounded-3xl border border-line bg-white p-4 shadow-sm">
      <svg
        viewBox="0 0 420 300"
        role="img"
        aria-label="Schéma indicatif du quartier Saint-Jérôme, délimité au nord par la rue de l'Université, au sud par la rue Chevreul, à l'ouest par la rue d'Anvers et à l'est par l'avenue Jean Jaurès"
        className="h-auto w-full rounded-2xl bg-leaf"
      >
        {/* Rues du quartier (schématiques) */}
        {verticals.map((x) => (
          <line key={`v${x}`} x1={x} y1={34} x2={x} y2={266} stroke="#b9cdbd" strokeWidth={2} />
        ))}
        {horizontals.map((y) => (
          <line key={`h${y}`} x1={44} y1={y} x2={376} y2={y} stroke="#b9cdbd" strokeWidth={2} />
        ))}

        {/* Périmètre */}
        <rect
          x={78}
          y={62}
          width={264}
          height={176}
          fill="#2f6b4c"
          fillOpacity={0.12}
          stroke="#2f6b4c"
          strokeWidth={2.5}
          strokeDasharray="7 6"
          rx={4}
        />
        <text
          x={210}
          y={156}
          textAnchor="middle"
          fontFamily="var(--font-fraunces), Georgia, serif"
          fontWeight={700}
          fontSize={22}
          fill="#1f3a2e"
        >
          Quartier Saint-Jérôme
        </text>

        {/* Limites */}
        <text x={210} y={50} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1f3a2e">
          rue de l&rsquo;Université
        </text>
        <text x={210} y={262} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1f3a2e">
          rue Chevreul
        </text>
        <text
          x={62}
          y={150}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill="#1f3a2e"
          transform="rotate(-90 62 150)"
        >
          rue d&rsquo;Anvers
        </text>
        <text
          x={358}
          y={150}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill="#1f3a2e"
          transform="rotate(90 358 150)"
        >
          avenue Jean Jaurès
        </text>

        {/* Nord */}
        <text x={398} y={24} textAnchor="end" fontSize={12} fontWeight={700} fill="#1f3a2e">
          N ↑
        </text>
      </svg>
      <figcaption className="px-2 pb-1 pt-3 text-sm text-text/75">
        Schéma indicatif, non à l&rsquo;échelle. Limites : rue de l&rsquo;Université (nord), rue
        Chevreul (sud), rue d&rsquo;Anvers (ouest), avenue Jean Jaurès (est).
      </figcaption>
    </figure>
  );
}
