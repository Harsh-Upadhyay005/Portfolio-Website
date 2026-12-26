function Legs({ titan = false }: { titan?: boolean }) {
  const fill = titan ? "#482a27" : "#54493f";
  return (
    <g fill={fill} stroke={titan ? "#ffb453" : "#261f25"} strokeWidth="2.2">
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(133 0) scale(-1 1)" : undefined}>
          <g className={right ? "eren-thigh opposite" : "eren-thigh"}>
            <path d="M45 128L34 154Q37 167 54 161L68 140L62 126Z"/>
            {titan && <path d="M39 155L47 134L58 140Z" fill="#a24e32" stroke="none"/>}
            <g className="eren-shin">
              <path d="M34 154L29 179L19 185Q16 189 23 189H44L54 159"
                fill={titan ? fill : "#382c29"}/>
              {titan
                ? <path d="M37 159L33 180L46 162Z" fill="#a24e32" stroke="none"/>
                : <path d="M35 159L51 163M22 185H43" fill="none" stroke="#987057"/>}
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

function Arms({ titan = false }: { titan?: boolean }) {
  return (
    <g fill={titan ? "#482a27" : "#695f60"} stroke={titan ? "#ffb453" : "#261f25"} strokeWidth="2.2">
      {[false, true].map(right => (
        <g key={String(right)} transform={right ? "translate(133 0) scale(-1 1)" : undefined}>
          <g className={right ? "eren-arm opposite" : "eren-arm"}>
            {titan ? <>
              <path d="M36 70Q12 65 4 99L2 114L21 119L35 96Z"/>
              <path d="M26 78Q6 80 5 108L15 94Z" fill="#a24e32" stroke="none"/>
              <g className="eren-elbow">
                <path d="M3 106L-3 136L-12 151L-5 162L7 157L14 138L23 109"/>
                <path d="M7 114L2 137L14 117Z" fill="#a24e32" stroke="none"/>
              </g>
            </> : <>
              <path d="M49 90Q37 87 32 112L46 117L52 100Z"/>
              <g className="eren-elbow">
                <path d="M31 122Q23 137 36 138L41 129Z" fill="#f6d9c5"/>
                <path d="M33 108L28 128L41 132L47 111"/>
                <path d="M32 121L40 123" stroke="#443b3e"/>
              </g>
            </>}
          </g>
        </g>
      ))}
    </g>
  );
}

export default function ErenYeager() {
  return (
    <span className="eren-flight" aria-hidden="true">
      <svg viewBox="0 0 144 196" fill="#222348" stroke="#261f25" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="eren-hair" x2="0" y2="1">
            <stop stopColor="#565256"/><stop offset=".55" stopColor="#403d40"/><stop offset="1" stopColor="#29272a"/>
          </linearGradient>
          <linearGradient id="titan-shadow" x2="0" y2="1">
            <stop stopColor="#211c22"/><stop offset=".7" stopColor="#512d29"/><stop offset="1" stopColor="#1f1b22"/>
          </linearGradient>
          <radialGradient id="shift-glow">
            <stop stopColor="#fff7b0"/><stop offset=".48" stopColor="#ffb32f" stopOpacity=".7"/><stop offset="1" stopColor="#ff7621" stopOpacity="0"/>
          </radialGradient>
          <path id="shift-bolt" d="M111 -78L82 -30L96 -33L66 14L76 8L53 60M85 -20L116 -35L110 -23L138 -32M28 92L-17 56L-9 81L-34 66M94 105L141 74L133 101L170 80M41 131L9 151L20 155L-14 182M98 124L139 162L124 157L150 185"/>
        </defs>
        <g className="shift-aura" stroke="none">
          <ellipse cx="68" cy="74" rx="112" ry="145" fill="url(#shift-glow)"/>
        </g>
        <g className="human-form">
          <Legs />
          <g className="scout-body">
            <Arms />
            <path d="M46 89L49 110L43 143L67 139L92 143L86 106L85 86Z" fill="#695f60"/>
            <path d="M45 91L55 112L54 138L79 139L76 108L84 91Z" fill="#d5c8b9"/>
            <path d="M60 99L71 110M72 100L62 109M59 103L61 115M73 103L76 115" strokeWidth="1.8" fill="none"/>
            <g className="eren-scarf">
              <path d="M50 95Q46 125 8 149L24 151L30 161Q61 128 66 95Z" fill="#952234"/>
              <path d="M48 125Q45 134 26 149L34 138Z" stroke="none" fill="#651b29"/>
            </g>
            <path d="M36 85L40 73Q64 63 93 76L95 84L103 95Q80 96 70 103Q52 108 28 94L31 85Z" fill="#972337"/>
            <path d="M37 84Q57 96 86 86Q60 106 37 84" fill="#551321" stroke="none"/>
            <path d="M34 90Q52 104 71 98" stroke="#bc3949" strokeWidth="2" fill="none"/>
            <g className="eren-neck">
            <g className="scout-head">
              <g transform="translate(-43 -15) scale(.19)" strokeWidth="10" stroke="#251f24">
                <path d="M422 306L438 435L475 475L654 457L690 420L709 283Z" fill="#302e32"/>
                <path d="M447 372Q420 372 439 411L459 429Q479 493 566 529Q644 494 669 425Q704 396 684 372L674 290L559 168L451 301Z" fill="#f3ded0"/>
                <path d="M451 388L467 400L477 351L497 364L522 309L556 228L611 321L642 343L665 409L681 345L554 183Z" stroke="none" fill="#d9b9aa"/>
                <g className="eren-rest" fill="none" strokeWidth="7">
                  <path d="M545 476Q570 465 593 476M563 486H573" strokeWidth="5"/>
                  <path d="M475 335Q517 331 539 351M589 351Q613 332 651 335" strokeWidth="15" stroke="#382e2d"/>
                </g>
                <path d="M559 444Q569 452 577 443" stroke="#ab8170" fill="none" strokeWidth="5"/>
                <path d="M491 402Q510 407 528 400M606 400Q623 407 641 399" fill="none" stroke="#bd9887" strokeWidth="4"/>
              </g>
              <g className="scout-eyes">
                {[54,76].map(x => <g key={x} transform={`translate(${x} 56)`}>
                  <path d="M-6 -3Q-6 6 0 5Q7 5 6 -3Z" fill="#fffaf4" strokeWidth=".8"/>
                  <ellipse rx="4.15" ry="4.6" fill="#367768" strokeWidth="1.1"/>
                  <ellipse cy="-.8" rx="2" ry="2.9" fill="#102e2b" stroke="none"/>
                  <path d="M-2 2Q0 4 2 2" fill="none" stroke="#87dec0" strokeWidth="1.1"/>
                  <circle cx="-1.7" cy="-1.8" r="1.1" fill="white" stroke="none"/>
                </g>)}
                <path d="M47 52Q55 51 60 54M69 54Q75 51 83 52" fill="none" strokeWidth="2.2"/>
              </g>
              <g className="scout-smile">
                <path d="M48 49Q53 45 59 48M70 48Q76 45 81 49" fill="none" strokeWidth="2"/>
                <path d="M47 57Q53 48 60 57M69 57Q76 48 82 57" fill="none" strokeWidth="3"/>
                <path d="M56 69Q65 72 75 69Q67 86 56 69Z" fill="#a44549" strokeWidth="1.7"/>
                <path d="M59 70Q65 72 72 70" fill="none" stroke="white" strokeWidth="1.5"/>
                <path d="M44 61l-2 3m6-3-2 3m37-3-2 3m6-3-2 3" stroke="#ea8d82" strokeWidth="1.7"/>
              </g>
              <g transform="translate(-43 -15) scale(.19)" stroke="#211f22" strokeWidth="9">
                <path fill="url(#eren-hair)" d="M456 416Q432 397 431 364L433 404Q391 367 396 306L377 334Q376 272 401 234L364 252Q409 216 436 162L398 174Q432 142 479 129Q515 102 543 106L510 88Q573 89 605 122L624 103L617 124Q674 124 706 164L680 157Q736 191 744 265L720 234Q744 303 728 357L716 321L729 404L698 377L694 409L672 373L656 399Q671 343 579 249L601 307Q564 261 557 210Q504 283 496 346L487 299Q450 363 456 416Z"/>
                <path d="M426 377Q415 326 447 242M643 213Q669 240 677 274M684 284L693 317M577 222L611 273M454 368L471 307" fill="none" strokeWidth="5"/>
                <path d="M467 155L488 146M460 208L478 198L469 218L489 207M503 222L514 231M621 226L634 238L629 218L642 230M660 173L674 182" stroke="#797478" strokeWidth="5" fill="none"/>
              </g>
            </g>
            </g>
          </g>
        </g>
        <g className="titan-form" stroke="#231b1c" fill="url(#titan-shadow)">
          <Legs titan />
          <Arms titan />
          <path d="M49 54L28 73L32 103L44 129L67 146L89 128L99 98L104 71L85 50Z" stroke="#ffb453" strokeWidth="2.2"/>
          <g fill="#a24e32" stroke="none">
            <path d="M29 84Q48 74 64 91L61 103Q34 106 29 84M103 83Q81 74 69 90L71 103Q96 104 103 83"/>
            <path d="M48 106L63 109L63 117L51 113ZM84 106L69 109L69 117L81 113ZM53 117L63 120L63 130L55 125ZM79 117L69 120L69 130L77 125Z"/>
          </g>
          <g className="eren-neck">
          <path d="M49 54L44 72L66 85L89 71L85 51Z" fill="#663329"/>
          <g className="scout-head">
          <path fill="#342328" d="M33 28L19 17L40 55L51 68L67 75L85 66L97 45L113 16L94 26L85 0L55 -2Z"/>
          <path fill="#19191f" stroke="#492b22" d="M35 69L43 50L37 28L44 43L55 12L50 37L68 1L80 30L76 10L91 34L84 63L96 55L91 80L111 65L103 36L116 54L105 5Q100 -24 71 -26L78 -33Q42 -32 29 -4L16 53L31 33L22 74Z"/>
          <path d="M47 36L62 42Q51 47 47 36M86 36L71 42Q82 47 86 36" fill="#b5ffcd" stroke="#38e790" strokeWidth="2" className="titan-eyes"/>
          <path d="M45 48L55 53L50 43M88 47L77 53L83 44M67 46L62 53L69 54" stroke="#b56544" strokeWidth="2" fill="none"/>
          <path d="M46 51Q65 65 87 51L78 64L66 68L54 64Z" fill="#ffedcf" strokeWidth="1.6"/>
          <path d="M51 56Q66 67 82 56M58 57L59 65M65 59V67M73 58L72 65" strokeWidth="1.5" fill="none"/>
          </g>
          </g>
        </g>
        <g className="shift-lightning" fill="none" stroke="#ffab20">
          <use href="#shift-bolt" strokeWidth="7"/>
          <use href="#shift-bolt" stroke="#fffbd7" strokeWidth="2.6"/>
        </g>
        <g className="shift-steam" stroke="none" fill="#fff3de">
          {[10, 113, 34, 137, 76].map((x, i) =>
            <g key={x} transform={`translate(${x} ${i % 2 ? 129 : 175})`}>
              <path style={{ animationDelay: `${-i * .31}s` }} d="M0 0C20 -34 -24 -40 3 -79C-32 -46 5 -27 0 0"/>
            </g>
          )}
        </g>
      </svg>
    </span>
  );
}
