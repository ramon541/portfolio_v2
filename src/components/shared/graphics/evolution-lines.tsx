/**
 * Hero Evolution Lines — Lovable `graphics.tsx` @ ba27f721…
 * Mobile composition reduced via `.hero-art` / `.evolution-lines` CSS (LOV-RESP-003/004).
 */
export function EvolutionLines() {
  return (
    <svg
      className="evolution-lines"
      viewBox="0 0 600 440"
      fill="none"
      aria-hidden="true"
      data-graphic="evolution-lines"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M ${32 + i * 42} 0 V 105 Q ${32 + i * 42} 155 ${72 + i * 42} 195 L ${310 + i * 42} 433`}
        />
      ))}
      <circle cx="32" cy="105" r="5" className="evolution-point" />
    </svg>
  );
}
