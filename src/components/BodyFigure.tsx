// Original body map illustration drawn for Swasthya (not copied from any source).
// Each organ is a group the user can tap. Shapes are simplified, not to scale.
import { createContext, useContext, type KeyboardEvent, type ReactNode } from 'react';

export type View = 'front' | 'back';

const BODY = 'M133,80 C137.7,83.0 132.2,94.0 135,98 C137.8,102.0 144.8,102.0 150,104 C155.2,106.0 161.3,107.2 166,110 C170.7,112.8 175.0,116.0 178,121 C181.0,126.0 182.5,132.7 184,140 C185.5,147.3 186.0,155.8 187,165 C188.0,174.2 188.7,183.8 190,195 C191.3,206.2 193.5,220.8 195,232 C196.5,243.2 197.7,253.3 199,262 C200.3,270.7 202.3,277.7 203,284 C203.7,290.3 204.0,296.0 203,300 C202.0,304.0 199.2,307.7 197,308 C194.8,308.3 191.7,305.7 190,302 C188.3,298.3 188.3,292.7 187,286 C185.7,279.3 184.0,271.0 182,262 C180.0,253.0 177.0,242.3 175,232 C173.0,221.7 171.8,211.2 170,200 C168.2,188.8 165.5,168.3 164,165 C162.5,161.7 161.7,172.5 161,180 C160.3,187.5 159.8,200.3 160,210 C160.2,219.7 160.8,229.3 162,238 C163.2,246.7 166.0,251.7 167,262 C168.0,272.3 168.5,286.2 168,300 C167.5,313.8 165.7,330.8 164,345 C162.3,359.2 158.5,371.7 158,385 C157.5,398.3 161.3,410.8 161,425 C160.7,439.2 156.5,458.8 156,470 C155.5,481.2 156.5,486.3 158,492 C159.5,497.7 166.3,501.3 165,504 C163.7,506.7 154.3,508.2 150,508 C145.7,507.8 141.0,507.3 139,503 C137.0,498.7 138.3,492.5 138,482 C137.7,471.5 137.7,455.0 137,440 C136.3,425.0 135.0,408.7 134,392 C133.0,375.3 132.3,356.2 131,340 C129.7,323.8 127.8,303.7 126,295 C124.2,286.3 122.0,288.0 120,288 C118.0,288.0 115.8,286.3 114,295 C112.2,303.7 110.3,323.8 109,340 C107.7,356.2 107.0,375.3 106,392 C105.0,408.7 103.7,425.0 103,440 C102.3,455.0 102.3,471.5 102,482 C101.7,492.5 103.0,498.7 101,503 C99.0,507.3 94.3,507.8 90,508 C85.7,508.2 76.3,506.7 75,504 C73.7,501.3 80.5,497.7 82,492 C83.5,486.3 84.5,481.2 84,470 C83.5,458.8 79.3,439.2 79,425 C78.7,410.8 82.5,398.3 82,385 C81.5,371.7 77.7,359.2 76,345 C74.3,330.8 72.5,313.8 72,300 C71.5,286.2 72.0,272.3 73,262 C74.0,251.7 76.8,246.7 78,238 C79.2,229.3 79.8,219.7 80,210 C80.2,200.3 79.7,187.5 79,180 C78.3,172.5 77.5,161.7 76,165 C74.5,168.3 71.8,188.8 70,200 C68.2,211.2 67.0,221.7 65,232 C63.0,242.3 60.0,253.0 58,262 C56.0,271.0 54.3,279.3 53,286 C51.7,292.7 51.7,298.3 50,302 C48.3,305.7 45.2,308.3 43,308 C40.8,307.7 38.0,304.0 37,300 C36.0,296.0 36.3,290.3 37,284 C37.7,277.7 39.7,270.7 41,262 C42.3,253.3 43.5,243.2 45,232 C46.5,220.8 48.7,206.2 50,195 C51.3,183.8 52.0,174.2 53,165 C54.0,155.8 54.5,147.3 56,140 C57.5,132.7 59.0,126.0 62,121 C65.0,116.0 69.3,112.8 74,110 C78.7,107.2 84.8,106.0 90,104 C95.2,102.0 102.2,102.0 105,98 C107.8,94.0 102.3,83.0 107,80 C111.7,77.0 128.3,77.0 133,80Z';

interface Props {
  view: View;
  selected: string | null;
  onSelect: (organId: string) => void;
  names: Record<string, string>;
}

const Ctx = createContext<Omit<Props, 'view'>>({ selected: null, onSelect: () => {}, names: {} });

/** One tappable organ. */
function O({ id, children }: { id: string; children: ReactNode }) {
  const { selected, onSelect, names } = useContext(Ctx);
  return (
    <g
      className={`organ-shape ${selected === id ? 'is-selected' : ''} ${selected && selected !== id ? 'is-dimmed' : ''}`}
      data-organ={id}
      role="button"
      tabIndex={0}
      aria-label={names[id] ?? id}
      aria-pressed={selected === id}
      onClick={(e) => { e.stopPropagation(); onSelect(id); }}
      onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); } }}
    >
      <title>{names[id] ?? id}</title>
      {children}
    </g>
  );
}

export function BodyFigure({ view, selected, onSelect, names }: Props) {
  return (
    <Ctx.Provider value={{ selected, onSelect, names }}>
    <svg viewBox="0 0 240 520" className={`body-figure view-${view}`} role="group" aria-label={`Body, ${view} view`}>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="var(--accent)" floodOpacity="0.9" />
        </filter>
      </defs>

      {/* Skin: the whole body outline */}
      <O id="skin">
        <path d={BODY} className="skin" />
        <ellipse cx="120" cy="46" rx="27" ry="34" className="skin" />
        {view === 'back' && <path d="M94,38 C94,14 146,14 146,38 C146,30 134,22 120,22 C106,22 94,30 94,38Z" className="hair" />}
        {view === 'front' && <path d="M113,66 Q120,71 127,66" className="face-line" />}
      </O>

      <O id="brain">
        <path d="M97,40 C95,22 107,13 120,13 C133,13 145,22 143,40 C138,45 102,45 97,40Z" className="o-brain" />
        <path d="M120,14 V42 M103,24 q6,2 4,8 q-2,5 4,7 M137,24 q-6,2 -4,8 q2,5 -4,7 M110,17 q3,5 -1,9 M130,17 q-3,5 1,9" className="o-line" />
      </O>

      {view === 'front' && (
        <>
          <O id="eyes">
            <rect x="99" y="44" width="42" height="14" className="hit" />
            <ellipse cx="109" cy="51" rx="6" ry="3.6" className="o-eye" />
            <ellipse cx="131" cy="51" rx="6" ry="3.6" className="o-eye" />
            <circle cx="109" cy="51" r="2.2" className="o-iris" />
            <circle cx="131" cy="51" r="2.2" className="o-iris" />
          </O>

          <O id="thyroid">
            <circle cx="120" cy="92" r="13" className="hit" />
            <path d="M120,92 C116,86 108,86 109,93 C110,99 117,99 120,95 C123,99 130,99 131,93 C132,86 124,86 120,92Z" className="o-thyroid" />
          </O>

          <O id="blood-vessels">
            <path d="M176,128 C182,170 186,210 194,260 L198,285 M64,128 C58,170 54,210 46,260 L42,285 M140,298 C146,340 146,380 148,420 L150,480 M100,298 C94,340 94,380 92,420 L90,480" className="hit-line" />
            <path d="M176,128 C182,170 186,210 194,260 L198,285 M140,298 C146,340 146,380 148,420 L150,480" className="o-artery" />
            <path d="M64,128 C58,170 54,210 46,260 L42,285 M100,298 C94,340 94,380 92,420 L90,480" className="o-vein" />
          </O>

          <O id="lungs">
            <path d="M114,118 C104,116 94,126 91,145 C88,165 89,182 92,192 C100,194 110,190 116,186 C117,165 117,135 114,118Z" className="o-lung" />
            <path d="M126,118 C136,116 146,126 149,145 C152,165 151,182 148,192 C140,194 132,190 128,186 C126,170 126,135 126,118Z" className="o-lung" />
            <path d="M120,102 V126 M120,126 L111,137 M120,126 L129,137" className="o-airway" />
          </O>

          <O id="heart">
            <path d="M127,149 C122,142 111,145 112,156 C113,166 123,174 131,181 C138,173 145,162 142,153 C140,144 131,144 127,149Z" className="o-heart" />
            <path d="M124,146 C124,138 128,134 133,134" className="o-heart-vessel" />
          </O>

          <O id="liver">
            <path d="M88,196 C96,190 122,190 134,196 C136,202 130,206 120,210 C110,216 98,224 92,222 C86,216 85,204 88,196Z" className="o-liver" />
          </O>

          <O id="stomach">
            <path d="M132,196 C142,192 152,198 152,210 C152,224 142,232 130,232 C122,232 118,226 122,222 C130,222 136,218 136,210 C136,204 132,200 132,196Z" className="o-stomach" />
          </O>

          <O id="pancreas">
            <path d="M104,232 C112,228 126,236 140,232 C146,230 150,234 146,238 C136,243 120,240 108,240 C100,240 98,234 104,232Z" className="o-pancreas" />
          </O>

          <O id="intestines">
            <path d="M100,288 L100,252 C100,246 104,244 110,244 L132,244 C138,244 142,246 142,252 L142,288" className="o-colon" />
            <path d="M108,256 q6,-5 12,0 t12,0 q5,4 0,8 q-6,5 -12,0 t-12,0 q-5,4 0,8 q6,5 12,0 t12,0 q5,4 0,8 q-6,5 -12,0 t-12,0" className="o-small-int" />
          </O>
        </>
      )}

      {view === 'back' && (
        <>
          <O id="muscles">
            <path d="M58,124 C62,114 76,110 82,118 C84,130 78,146 70,150 C62,146 56,136 58,124Z M182,124 C178,114 164,110 158,118 C156,130 162,146 170,150 C178,146 184,136 182,124Z" className="o-muscle" />
            <path d="M86,312 C88,300 110,300 113,312 C114,335 110,360 100,374 C90,360 85,335 86,312Z M154,312 C152,300 130,300 127,312 C126,335 130,360 140,374 C150,360 155,335 154,312Z" className="o-muscle" />
            <path d="M89,400 C92,390 108,390 110,400 C112,425 106,450 100,455 C93,450 87,425 89,400Z M151,400 C148,390 132,390 130,400 C128,425 134,450 140,455 C147,450 153,425 151,400Z" className="o-muscle" />
            <path d="M99,314 V362 M141,314 V362 M99,402 V440 M141,402 V440" className="o-muscle-line" />
          </O>

          <O id="lungs">
            <path d="M113,118 C103,116 92,126 89,145 C86,165 87,182 90,194 C99,197 108,192 113,188Z" className="o-lung" />
            <path d="M127,118 C137,116 148,126 151,145 C154,165 153,182 150,194 C141,197 132,192 127,188Z" className="o-lung" />
          </O>

          <O id="kidneys">
            <path d="M104,206 C96,206 93,216 94,224 C95,234 101,240 108,238 C112,236 110,230 107,226 C105,222 107,218 110,216 C113,212 110,206 104,206Z" className="o-kidney" />
            <path d="M136,206 C144,206 147,216 146,224 C145,234 139,240 132,238 C128,236 130,230 133,226 C135,222 133,218 130,216 C127,212 130,206 136,206Z" className="o-kidney" />
          </O>

          <O id="bones">
            {Array.from({ length: 17 }, (_, i) => (
              <rect key={i} x="115" y={88 + i * 10.5} width="10" height="8" rx="2.5" className="o-bone" />
            ))}
            <path d="M117,268 C108,262 96,260 92,268 C88,278 94,292 106,296 L116,292 Z M123,268 C132,262 144,260 148,268 C152,278 146,292 134,296 L124,292 Z" className="o-bone" />
            <path d="M114,266 L126,266 L123,292 L120,298 L117,292 Z" className="o-bone" />
          </O>
        </>
      )}
    </svg>
    </Ctx.Provider>
  );
}
