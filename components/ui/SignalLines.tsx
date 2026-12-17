// A travelling highlight follows the same path as the fine stationary lines.
export function SignalLines() {
  const curve = "M 0 157 C 168 159 158 23 286 62 S 531 262 672 28";
  return (
    <svg viewBox="0 0 672 235" fill="none" stroke="currentColor" aria-hidden="true" className="signal-lines">
      {Array.from({ length: 10 }, (_, i) =>
        <path key={i} d={curve} transform={`translate(0 ${i * 6}) rotate(${-i * .68} 336 120)`} opacity={.08 + i * .013} />
      )}
      <path d={curve} className="signal-thread" pathLength="100" strokeLinecap="round" strokeWidth="2.6" strokeDasharray="0.5 2 7 110"/>
    </svg>
  );
}
