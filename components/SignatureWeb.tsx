// Draw a quarter web from each bottom corner, with a little slack between spokes.
const angles = [0, 6, 13, 20, 28, 38, 48, 59, 68, 76, 84, 90];
function point(angle: number, radius: number) {
  const radians = angle * Math.PI / 180;
  return `${(radius * Math.cos(radians)).toFixed(1)} ${(radius * Math.sin(radians)).toFixed(1)}`;
}

function ring(radius: number) {
  return angles.map((angle, i) => {
    if (!i) return `M${point(angle, radius)}`;
    const mid = (angle + angles[i - 1]) / 2;
    return `Q${point(mid, radius * .88)} ${point(angle, radius)}`;
  }).join(" ");
}

export default function SignatureWeb() {
  return (
    <div className="signature-webs" aria-hidden="true">
      <div className="signature-street" />
      <svg className="spider-home" viewBox="0 0 180 180">
        <g stroke="#282336" strokeWidth="2" strokeLinejoin="round">
          <g className="sleep-marks">
            <path fill="#acc5ee" d="M7 14Q20 19 39 14Q46 17 42 26Q24 29 6 26Q3 20 7 14Z"/>
            <path fill="none" stroke="#e6efff" d="M9 20Q22 24 39 20"/>
          </g>
          <g className="sleep-marks" fill="none" stroke="#fff4da" strokeWidth="2.6" strokeLinecap="round">
            <path d="M17 -6h7l-7 8h7M27 -20h9l-9 10h9M41 -37h12L41 -24h12"/>
          </g>
        </g>
      </svg>
      {["left", "right"].map(side => (
        <svg key={side} className={`web-${side}`} viewBox="0 0 600 360" fill="none">
          <g stroke="currentColor" strokeWidth="1.2">
            {angles.map(angle => <path key={angle} d={`M0 0L${point(angle, 620)}`}/>)}
            {[30, 52, 76, 103, 134, 168, 201, 235, 274, 315, 358, 405, 455, 508, 564].map(radius =>
              <path key={radius} d={ring(radius)}/>)}
          </g>
          <g className="web-glints" fill="var(--signature-blue)">
            <path transform="rotate(59) translate(235 0) rotate(-59)" d="M0-13Q1 0 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13Z"/>
            <circle transform="rotate(28) translate(168 0)" r="3"/>
            <circle transform="rotate(13) translate(315 0)" r="4"/>
            <circle transform="rotate(6) translate(455 0)" r="3"/>
            <circle transform="rotate(76) translate(201 0)" r="2.5"/>
          </g>
        </svg>
      ))}
    </div>
  );
}
