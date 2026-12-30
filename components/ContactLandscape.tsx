const pines = [
  [2, 220, 145], [22, 215, 93], [41, 211, 73], [57, 225, 94],
  [76, 224, 59], [95, 230, 38], [115, 239, 43], [137, 241, 26],
  [422, 223, 132], [403, 225, 85], [383, 224, 106], [366, 232, 62],
  [355, 228, 48], [335, 239, 65], [316, 242, 33], [300, 245, 41],
];

export default function ContactLandscape() {
  return (
    <svg className="contact-landscape" viewBox="0 0 420 260" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="lake-reflection" x2="0" y2="1">
          <stop stopColor="var(--water)"/>
          <stop offset="1" stopColor="var(--shore)"/>
        </linearGradient>
        <linearGradient id="lake-sun" x2="0" y2="1">
          <stop stopColor="var(--sun-top)"/>
          <stop offset="1" stopColor="var(--sun-base)"/>
        </linearGradient>
        <path id="lake-pine" d="M0 -100L4 -81 2 -82 8 -70 4 -72 11 -58 5 -61 14 -47 8 -50 16 -36 9 -39 19 -23 11 -27 22 -11 2 -15 2 0H-2V-15L-21 -10 -12 -27 -18 -22 -10 -40 -16 -35 -8 -51 -13 -46 -6 -62 -10 -59 -4 -73 -7 -70 -2 -83 -4 -80Z"/>
      </defs>
      <g className="lake-stars" fill="#fff7da">
        {[[48,23],[96,62],[137,34],[205,14],[241,43],[359,21],[390,63],[224,71],[162,83]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="1.35"/>)}
        <path d="M179 36l2 7 6 2-6 1-2 8-2-8-6-1 6-2zm155 25 1 5 5 1-5 1-1 5-1-5-5-1 5-1z"/>
      </g>
      <g className="lake-orb">
        <circle cx="282" cy="83" r="65" fill="var(--sun-top)" opacity=".1"/>
        <circle cx="282" cy="83" r="55" fill="var(--sun-top)" opacity=".16"/>
        <circle cx="282" cy="83" r="45" fill="url(#lake-sun)"/>
      </g>
      <g className="lake-birds" fill="none" stroke="var(--near)" strokeWidth="2" strokeLinecap="round">
        <path d="M117 56q7 -1 11 5 2 -8 10 -10M151 38q6 0 9 4 3 -6 8 -7M164 69q5 -1 8 3 2 -6 7 -7"/>
      </g>
      <path fill="var(--far)" d="M0 89L46 104 78 93 106 103 166 130 198 115 215 118 251 94 264 99 288 85 308 97 363 61 397 80 420 74V171H0Z"/>
      <path fill="var(--mid)" d="M0 60L36 75 53 73 107 110 136 116 191 143 238 124 274 128 341 98 365 99 420 67V173H0Z"/>
      <path fill="var(--near)" d="M0 91Q56 103 90 129T198 160L268 149 292 136 337 128 420 94V178H0Z"/>
      <path fill="url(#lake-reflection)" d="M0 159H420V260H0Z"/>
      <g className="lake-glints" stroke="var(--sun-top)" strokeLinecap="round">
        <path d="M241 161h66m-48 4h33m-55 4h27m5 0h33m-53 5h38m-30 7h16m5 0h14m-58 7h27m8 5h17m-50 7h22m-4 7h13m-31 9h8" strokeWidth="2" opacity=".85"/>
        <path d="M105 177h56m18 0h25m-60 14h56m-10 14h21m-47 12h18m124-40h38m-49 17h24" opacity=".55"/>
      </g>
      <g fill="var(--forest)">
        <path d="M0 115Q57 117 86 146L158 166 211 173H0ZM420 118L352 140 324 159 294 166H420Z"/>
        {Array.from({length: 42}, (_,i) => {
          const x = i < 25 ? i * 6 : 420 - (i - 25) * 7;
          const y = i < 25 ? 128 + i * 1.77 : 132 + (i - 25) * 2;
          return <use key={x} href="#lake-pine" transform={`translate(${x} ${y}) scale(${.09 + (i * 7 % 11) / 100})`}/>;
        })}
      </g>
      <g fill="var(--shore)">
        <path d="M0 158L99 202 173 222 206 239 271 231 363 193 420 177V260H0Z"/>
        {pines.map(([x,y,h]) => <use key={x} href="#lake-pine" transform={`translate(${x} ${y}) scale(${h/100})`}/>)}
      </g>
    </svg>
  );
}
