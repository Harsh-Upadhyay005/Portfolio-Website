import { useEffect, useRef } from "react";
import { animateWorkshop } from "./iron-workshop";
import "./iron-man.css";

const red = "url(#im-crimson)";
const gold = "url(#im-gold)";

function Jet() {
  return (
    <g className="im-jet" stroke="none">
      <path fill="url(#im-flame)" d="M-6 0C-10 7-3 22 0 40C3 23 10 8 6 0Z"/>
      <path fill="url(#im-plasma)" d="M-4 0Q-5 6 0 25Q5 7 4 0Z"/>
      <ellipse cy="1" rx="5" ry="2" fill="#fff"/>
    </g>
  );
}

function Leg() {
  return (
    <g className="im-thigh">
      <path fill={red} d="M58 122L78 129Q79 149 70 172L62 182 50 171Q45 145 58 122Z"/>
      <path fill={gold} d="M56 131L70 136Q69 152 59 168L51 158Q50 147 56 131Z"/>
      <path fill="#631321" d="M51 132L57 128 52 142 48 151 48 141Z"/>
      <path fill="#fff8ce" stroke="none" opacity=".65" d="M57 137L61 138 55 157Z"/>
      <path fill="none" stroke="#5f2821" d="M53 151L56 155 59 163 64 156M60 136L63 140 68 140"/>
      <path fill="#390d1d" d="M70 140L76 134 70 166 65 168Z"/>
      <path stroke="#ffb596" d="M53 141L51 157M68 156L71 142"/>
      <g className="im-calf">
        <path fill="#242331" d="M52 171H70L69 190 54 194Z"/>
        <path fill={red} d="M50 180L62 186 71 180Q73 190 68 199L64 219 50 219 48 199Z"/>
        <path fill="url(#im-shell)" d="M52 181L67 183 62 193 60 214 55 212 54 192Z"/>
        <path stroke="#ffc9ae" fill="none" d="M53 186L56 193 57 204"/>
        <path fill={gold} d="M51 190L55 194 56 212 51 207Z"/>
        <path fill="#62061c" d="M63 192L69 186 62 215 58 217Z"/>
        <path fill="url(#im-shell)" d="M52 164L64 166 70 174 63 184 51 181 48 173Z"/>
        <path fill="url(#im-steel)" d="M48 169L52 172 51 180 47 176Z M63 181L70 174 68 181 63 185Z"/>
        <path fill="#fc6a60" stroke="none" d="M50 173L54 166 63 168 54 170Z"/>
        <path fill="url(#im-shell)" d="M51 213L64 216 66 225 63 230H40Q38 224 49 220Z"/>
        <path fill={red} d="M49 217L61 218 58 224 44 222Z"/>
        <path stroke="#f8b694" d="M44 224L56 222"/>
        <path fill="#303342" d="M40 228H65V232H40Z"/>
        <g transform="translate(54 232)"><Jet/></g>
      </g>
    </g>
  );
}

function Arm() {
  return (
    <g className="im-arm" transform="translate(-3 0)">
      <path fill={gold} d="M44 61L60 66 51 93 40 96 35 87Z"/>
      <path fill="#3b1821" d="M53 75L59 69 51 93 45 94Z"/>
      <path fill="url(#im-shell)" d="M62 55Q46 42 36 56Q31 63 32 72L43 76 55 65 62 66Z"/>
      <path fill="url(#im-steel)" d="M33 69L42 71 51 62 56 62 43 75 33 73Z"/>
      <path fill="#ffc4ae" opacity=".7" stroke="none" d="M34 67Q35 54 45 52L41 56Z"/>
      <path fill="none" d="M35 69L43 71 53 62 59 62M41 78L48 82 51 80"/>
      <path stroke="#ffb2a4" fill="none" d="M38 64Q42 52 53 54"/>
      <circle cx="42" cy="92" r="8" fill="url(#im-steel)"/>
      <circle cx="42" cy="92" r="5" fill="#231922" stroke="#dba577"/>
      <g className="im-forearm">
        <path fill={red} d="M35 89L49 96 44 109 34 123 24 118Q25 102 35 89Z"/>
        <path fill="url(#im-shell)" d="M35 92L43 96 37 107 27 114 29 103Z"/>
        <path fill="#620922" d="M44 99L44 107 32 120 35 110Z"/>
        <path stroke="#ffa195" d="M29 109L35 96"/>
        <path fill={gold} d="M25 114L36 119 34 122 24 118Z"/>
        <g className="im-palm">
          <path fill={red} d="M25 117L34 122 33 132 31 133 29 127 24 133 14 132 9 130 10 128 18 128 9 126 10 124 19 125 13 122 15 120 21 123Z"/>
          <path stroke="#ffbfa4" d="M14 125L19 126M21 125L26 121"/>
          <circle cx="24" cy="130" r="3.5" fill="#dcffff"/>
          <g transform="translate(24 132)"><Jet/></g>
        </g>
      </g>
    </g>
  );
}

function Rotor() {
  return (
    <g transform="translate(26 134)">
      <g className="im-rotor">
        <path fill="url(#im-steel)" d="M-21 0V6A21 10 0 0 0 21 6V0Z"/>
        <ellipse rx="21" ry="11" fill={red}/>
        <ellipse rx="18" ry="9" fill="#0c1825" stroke="url(#im-gold)" strokeWidth="2"/>
        <g transform="scale(1 .48)">
          <g className="im-blades" fill="#a9bccb" stroke="#46576b">
            {[0,90,180,270].map(angle =>
              <path key={angle} transform={`rotate(${angle})`} d="M0 0Q-5 -12 1 -16L6 -14 3 0Z"/>)}
          </g>
          <circle r="5" fill={gold}/>
        </g>
        <path d="M-15 10Q-10 13 0 13" fill="none" stroke="#95f9ff" strokeWidth="1.5"/>
      </g>
    </g>
  );
}

function Workbench() {
  return (
    <g className="im-assembly" stroke="#101923" strokeWidth="1">
      <path fill="url(#im-steel)" d="M16 151H24L20 231H10ZM136 151H144L150 231H140Z"/>
      <path stroke="#63717d" d="M21 165L39 152M139 165L121 152" strokeWidth="4"/>
      <path fill="#43505d" d="M12 132H148L158 149H2Z"/>
      <path fill="url(#im-steel)" d="M2 149H158V158H2Z"/>
      <path stroke="#b0c6d0" d="M3 149H157M22 137H138" opacity=".75"/>
      <path stroke="#f1b05c" strokeDasharray="4 3" strokeWidth="3" d="M7 154H30M130 154H153"/>
      <ellipse cx="80" cy="142" rx="49" ry="5" fill="#161220" opacity=".65"/>
      <path fill="url(#im-steel)" d="M43 124L79 113 117 124 116 132 80 125 44 132Z"/>
      <Rotor/><g transform="translate(160) scale(-1 1)"><Rotor/></g>
      <path d="M65 134L61 144H51M95 134L99 144H109" stroke="#1d2331" strokeWidth="4" fill="none"/>
      <path fill={red} d="M57 121L68 107H92L103 121 95 136H65Z"/>
      <path fill="url(#im-shell)" d="M59 120L71 108H89L101 120 89 124H71Z"/>
      <path fill={gold} d="M62 119L71 113 80 116 89 113 98 119 91 127H69Z"/>
      <rect x="67" y="119" width="26" height="19" rx="6" fill="url(#im-steel)"/>
      <circle cx="80" cy="128" r="8" fill="#101827" stroke="#94a7be"/>
      <circle cx="80" cy="128" r="5" fill="#1f537a" stroke="#030d20"/>
      <circle cx="78" cy="126" r="2" fill="#cff7ff" stroke="none"/>
      <g className="im-charge" stroke="#81ffff" strokeWidth="3" fill="none">
        <path d="M61 127L65 131M99 127L95 131"/>
        <circle cx="80" cy="128" r="6" strokeWidth="1.7"/>
      </g>
      <g className="im-weld" strokeLinecap="round">
        <path d="M71 110l-9 -13M72 108l2 -16M70 110l-13 -4M73 109l7 -8" stroke="#ffbd44" strokeWidth="1.6"/>
        <circle cx="72" cy="110" r="3" fill="white" stroke="#ffecb2"/>
      </g>
    </g>
  );
}

type Props = {
  anchor: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  playing: boolean;
  disabled: boolean;
  onToggle: () => void;
};

export default function IronMan({ anchor, open, playing, disabled, onToggle }: Props) {
  const model = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const root = model.current;
    if (!root || playing) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const update = () => {
      stop?.();
      stop = motion.matches ? undefined : animateWorkshop(root);
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      stop?.();
      motion.removeEventListener("change", update);
    };
  }, [playing]);

  const label = playing ? "Pause music" : "Play music";
  return (
    <button ref={anchor} type="button" className="iron-man" data-playing={playing} disabled={disabled}
      aria-controls="scout-player" aria-expanded={open}
      aria-label={label} title={label} onClick={onToggle} data-html2canvas-ignore="true">
      <svg ref={model} viewBox="0 0 160 270" aria-hidden="true" stroke="#250f18" strokeWidth=".78" strokeLinejoin="round">
        <defs>
          <linearGradient id="im-crimson" x2=".96" y2=".24">
            <stop stopColor="#200816"/><stop offset=".12" stopColor="#73051b"/>
            <stop offset=".24" stopColor="#d42235"/><stop offset=".29" stopColor="#ffd3bf"/>
            <stop offset=".34" stopColor="#bd1725"/><stop offset=".57" stopColor="#810319"/>
            <stop offset=".81" stopColor="#300515"/><stop offset=".94" stopColor="#980c26"/>
            <stop offset="1" stopColor="#f29683"/>
          </linearGradient>
          <radialGradient id="im-shell" cx=".29" cy=".18" r=".88">
            <stop stopColor="#fff3dd"/><stop offset=".08" stopColor="#ff9d8c"/>
            <stop offset=".22" stopColor="#c6162c"/><stop offset=".56" stopColor="#770617"/>
            <stop offset=".85" stopColor="#310412"/><stop offset="1" stopColor="#ac2236"/>
          </radialGradient>
          <linearGradient id="im-steel" x2=".85" y2=".45">
            <stop stopColor="#080c14"/><stop offset=".29" stopColor="#434952"/>
            <stop offset=".38" stopColor="#a8b1bc"/><stop offset=".5" stopColor="#363e49"/>
            <stop offset=".8" stopColor="#0b0d17"/><stop offset="1" stopColor="#687080"/>
          </linearGradient>
          <linearGradient id="im-gold" x2=".93" y2=".28">
            <stop stopColor="#62301c"/><stop offset=".14" stopColor="#d39650"/>
            <stop offset=".26" stopColor="#fff4ce"/><stop offset=".36" stopColor="#edc681"/>
            <stop offset=".6" stopColor="#c49252"/><stop offset=".86" stopColor="#754123"/>
            <stop offset=".96" stopColor="#ffe7aa"/><stop offset="1" stopColor="#925132"/>
          </linearGradient>
          <radialGradient id="im-contact">
            <stop stopColor="#210e19" stopOpacity=".55"/><stop offset="1" stopColor="#210e19" stopOpacity="0"/>
          </radialGradient>
          <linearGradient id="im-plasma" x2="0" y2="1">
            <stop stopColor="#c3f9ff"/><stop offset=".25" stopColor="#fff"/>
            <stop offset=".72" stopColor="#fffbab"/><stop offset="1" stopColor="#ffbd36" stopOpacity="0"/>
          </linearGradient>
          <linearGradient id="im-flame" x2="0" y2="1">
            <stop stopColor="#fffb9b"/><stop offset=".37" stopColor="#ffac00"/>
            <stop offset="1" stopColor="#ff5500" stopOpacity=".12"/>
          </linearGradient>
        </defs>
        <ellipse className="im-shadow" cx="80" cy="232" rx="60" ry="7" stroke="none" fill="url(#im-contact)"/>
        <g className="im-flight">
          <Leg/><g transform="translate(160) scale(-1 1)"><Leg/></g>
          <g className="im-torso">
          <g transform="translate(80 0) scale(1.09 1) translate(-80 0)">
          <path fill="#271824" d="M60 62H100L99 126 80 140 61 126Z"/>
          <path fill={red} d="M56 118L80 124 104 118 107 130 91 134 80 142 69 134 53 130Z"/>
          {[2, 1, 0].map(i => <g key={i} transform={`translate(0 ${i * 10})`}>
            <path fill="url(#im-steel)" d="M58 89L80 93 102 89 99 100 80 108 61 100Z"/>
            <path fill={red} d="M60 88L72 93H88L100 88 97 98 80 105 63 98Z"/>
            <path fill="url(#im-shell)" d="M70 95L80 97 90 95 86 101 80 104 74 101Z"/>
            <path fill="none" stroke="#ffac89" d="M65 98L74 101"/>
          </g>)}
          <path fill="#231521" d="M69 43H91L95 52 113 61 107 81 92 97 80 99 68 97 53 81 47 61 65 52Z"/>
          <path fill={red} d="M61 52L70 49 80 54 90 49 99 52 80 68Z"/>
          {[false,true].map(right => (
            <g key={String(right)} transform={right ? "translate(160) scale(-1 1)" : undefined}>
              <path fill="url(#im-shell)" d="M48 61Q55 54 63 52L77 61 80 69 71 82Q57 87 51 76Z"/>
              <path fill="#ffad92" opacity=".52" stroke="none" d="M53 62Q58 55 64 56L72 60 62 59Z"/>
              <path fill="url(#im-steel)" d="M55 57L63 53 70 56 64 56 58 59Z"/>
              <path fill="none" stroke="#6f1521" d="M54 71L59 77 69 79 74 68"/>
              <path fill={red} d="M55 81L68 84 75 82 80 89 80 97 68 92Z"/>
              <path stroke="#ffab97" fill="none" d="M55 59L63 55 72 60M58 81L68 82"/>
              <path fill="#39101a" d="M59 87L68 94 71 103 62 97Z M62 103L71 108 75 119 62 112Z"/>
              <path fill={gold} d="M62 116L71 119 66 122 60 121Z"/>
            </g>
          ))}
          </g>
          <circle cx="80" cy="76" r="8.5" fill="#141622" stroke="#ce9180"/>
          <circle cx="80" cy="76" r="6.5" stroke="#86eaff" strokeWidth="1.6" strokeDasharray="1 1"/>
          <circle className="im-core" cx="80" cy="76" r="4" fill="white" stroke="#a9ffff"/>
          <g transform="translate(80 50) scale(.71 .8) translate(-80 -52)">
          <g className="im-helmet">
            <path fill="url(#im-shell)" d="M62 29Q61 12 80 12T98 29L96 46 88 55H72L64 46Z"/>
            <path fill="url(#im-steel)" d="M61 29H66V42L63 40Z M99 29H94V42L97 40Z"/>
            <path fill={gold} d="M66 21L72 18 75 28H85L88 18 94 21 95 34 90 40 90 47 86 51H74L70 47V40L65 34Z"/>
            <path fill="#683e25" d="M66 33L73 39 74 44 68 38Z M94 33L87 39 86 44 92 38Z"/>
            <path fill="#fff4bd" stroke="none" d="M68 21L71 20 74 30 70 31Z M74 40L85 40 88 38 73 38Z"/>
            <path d="M66 32L78 35 77 38 69 37Z M94 32L82 35 83 38 91 37Z" fill="#dfffff" stroke="#201b20" strokeWidth="1.3"/>
            <path d="M72 47L75 44H85L88 47 84 46H76Z" fill="#251918"/>
            <path d="M73 48L80 49 87 48 85 51H75Z" fill={gold}/>
            <path d="M70 35L76 36M90 35L84 36" stroke="#eaffff" strokeWidth="1.7" className="im-core"/>
            <path d="M67 20Q70 15 81 15" fill="none" stroke="#ffb4a0"/>
          </g>
          </g>
          </g>
          <Arm/><g transform="translate(160) scale(-1 1)"><Arm/></g>
          <Workbench/>
        </g>
      </svg>
    </button>
  );
}
