// Offset outlines follow the three rounded corners of the brand mark.
export function BrandLines() {
  return (
    <svg className="brand-lines wide-only" aria-hidden="true" width="500" height="360" viewBox="0 0 500 360" fill="none">
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M92 310V145a92 92 0 0 1 92-92h94a92 92 0 0 1 92 92v73a92 92 0 0 1-92 92Z"
          transform={`translate(${i * 13 - 38} ${i * 3 - 10}) rotate(${i * 3 - 18} 231 182)`}
          stroke={i === 9 ? "#a4adb4" : "#cdd2d7"} strokeWidth={i === 9 ? 2 : 1.3} />
      ))}
    </svg>
  );
}
