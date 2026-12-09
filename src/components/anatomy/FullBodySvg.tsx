import { ANATOMY_NODES } from '@/data/bodyMap';
import type { BodyRegionId } from '@/data/bodyMap';
import { AnatomyZone } from './AnatomyZone';

type Point = [number, number];

interface Region {
  id: BodyRegionId;
  d: string;
  badge: Point;
  transform?: string;
}

const WIDTH = 148;
const HEIGHT = 318;
const MIRROR = `translate(${WIDTH} 0) scale(-1 1)`;
const FRONT_ILLUSTRATION = new URL('../../assets/anatomy/human-silhouette-front.svg', import.meta.url).href;
const BACK_ILLUSTRATION = new URL('../../assets/anatomy/human-silhouette-back.svg', import.meta.url).href;

/*
 * The visible body is a public-domain medical line illustration. These paths
 * are deliberately transparent hit/highlight regions placed over that source;
 * they never replace or divide the underlying anatomical drawing.
 */
const HEAD = 'M74 8 C64 8 58 16 58 27 C58 38 65 46 74 49 C83 46 90 38 90 27 C90 16 84 8 74 8 Z';
const FACE = 'M74 15 C66 15 62 21 62 29 C62 37 67 43 74 46 C81 43 86 37 86 29 C86 21 82 15 74 15 Z';
const NECK = 'M67 42 C67 50 64 54 59 57 C63 64 68 68 74 70 C80 68 85 64 89 57 C84 54 81 50 81 42 Z';
const SHOULDER = 'M62 54 C54 52 46 54 39 59 C34 66 34 78 37 89 C40 101 44 111 48 118 C54 113 59 102 62 88 C65 75 66 63 62 54 Z';
const ARM = 'M43 70 C37 88 32 108 28 129 C25 148 25 166 28 183 C29 190 33 194 37 191 C41 188 41 182 40 174 C38 155 41 136 45 119 C49 101 53 83 56 72 C52 70 48 69 43 70 Z';
const HAND = 'M28 180 C24 184 21 190 20 195 C19 198 21 200 23 199 C25 198 26 194 28 191 C26 198 27 202 30 202 C33 202 34 197 35 193 C34 199 36 202 39 201 C42 199 41 194 40 190 C42 194 45 196 47 194 C48 192 45 187 42 183 C38 179 34 178 28 180 Z';
const CHEST = 'M62 57 C67 63 71 67 74 70 C77 67 81 63 86 57 C94 59 100 67 102 79 C99 92 91 103 74 108 C57 103 49 92 46 79 C48 67 54 59 62 57 Z';
const ABDOMEN = 'M55 103 C62 107 68 109 74 109 C80 109 86 107 93 103 C96 116 96 132 92 143 C88 151 82 155 74 156 C66 155 60 151 56 143 C52 132 52 116 55 103 Z';
const WAIST = 'M56 140 C62 149 68 153 74 154 C80 153 86 149 92 140 C95 150 95 162 91 169 C86 175 80 178 74 178 C68 178 62 175 57 169 C53 162 53 150 56 140 Z';
const HIP = 'M74 169 C65 166 57 169 51 176 C47 185 48 197 53 207 C58 216 65 221 72 224 L74 217 Z';
const THIGH = 'M74 207 C66 203 58 206 53 214 C51 227 52 242 56 254 C59 264 64 270 70 270 L74 258 Z';
const KNEE = 'M64 252 C67 258 71 260 74 257 C77 260 81 258 84 252 C86 260 85 267 82 272 C79 275 77 276 74 276 C71 276 69 275 66 272 C63 267 62 260 64 252 Z';
const LEG = 'M66 270 C69 273 72 274 74 273 C76 274 79 273 82 270 C82 279 80 288 79 296 C78 302 77 307 76 311 C75 314 73 314 72 311 C71 307 70 302 69 296 C68 288 66 279 66 270 Z';
const FOOT = 'M72 309 C73 312 75 312 76 309 C80 312 86 314 91 316 C96 318 96 320 92 321 C85 322 78 320 74 319 C69 321 61 321 57 319 C55 317 60 315 64 314 C68 313 70 311 72 309 Z';

const BACK_TORSO = 'M62 56 C54 58 48 65 46 77 C48 94 54 105 61 111 C66 115 70 118 74 120 C78 118 82 115 87 111 C94 105 100 94 102 77 C100 65 94 58 86 56 C82 65 78 70 74 73 C70 70 66 65 62 56 Z';
const BACK_LOWER = 'M56 107 C62 116 68 121 74 123 C80 121 86 116 92 107 C95 124 96 143 91 158 C87 170 81 178 74 181 C67 178 61 170 57 158 C52 143 53 124 56 107 Z';

const frontRegions: Region[] = [
  { id: 'head', d: HEAD, badge: [85, 19] },
  { id: 'face', d: FACE, badge: [74, 30] },
  { id: 'neck', d: NECK, badge: [74, 55] },
  { id: 'leftShoulder', d: SHOULDER, badge: [45, 75] },
  { id: 'rightShoulder', d: SHOULDER, badge: [103, 75], transform: MIRROR },
  { id: 'chest', d: CHEST, badge: [74, 83] },
  { id: 'abdomen', d: ABDOMEN, badge: [74, 126] },
  { id: 'waist', d: WAIST, badge: [74, 159] },
  { id: 'leftHip', d: HIP, badge: [62, 194] },
  { id: 'rightHip', d: HIP, badge: [86, 194], transform: MIRROR },
  { id: 'leftArm', d: ARM, badge: [30, 118] },
  { id: 'rightArm', d: ARM, badge: [118, 118], transform: MIRROR },
  { id: 'leftHand', d: HAND, badge: [25, 192] },
  { id: 'rightHand', d: HAND, badge: [123, 192], transform: MIRROR },
  { id: 'leftThigh', d: THIGH, badge: [61, 237] },
  { id: 'rightThigh', d: THIGH, badge: [87, 237], transform: MIRROR },
  { id: 'leftKnee', d: KNEE, badge: [66, 264] },
  { id: 'rightKnee', d: KNEE, badge: [82, 264], transform: MIRROR },
  { id: 'leftLeg', d: LEG, badge: [68, 289] },
  { id: 'rightLeg', d: LEG, badge: [80, 289], transform: MIRROR },
  { id: 'leftFoot', d: FOOT, badge: [62, 308] },
  { id: 'rightFoot', d: FOOT, badge: [86, 308], transform: MIRROR },
];

const backRegions: Region[] = [
  { id: 'head', d: HEAD, badge: [85, 19] },
  { id: 'neck', d: NECK, badge: [74, 55] },
  { id: 'leftShoulder', d: SHOULDER, badge: [45, 75] },
  { id: 'rightShoulder', d: SHOULDER, badge: [103, 75], transform: MIRROR },
  { id: 'upperBack', d: BACK_TORSO, badge: [74, 91] },
  { id: 'lowerBack', d: BACK_LOWER, badge: [74, 143] },
  { id: 'leftHip', d: HIP, badge: [62, 194] },
  { id: 'rightHip', d: HIP, badge: [86, 194], transform: MIRROR },
  { id: 'leftArm', d: ARM, badge: [30, 118] },
  { id: 'rightArm', d: ARM, badge: [118, 118], transform: MIRROR },
  { id: 'leftHand', d: HAND, badge: [25, 192] },
  { id: 'rightHand', d: HAND, badge: [123, 192], transform: MIRROR },
  { id: 'leftThigh', d: THIGH, badge: [61, 237] },
  { id: 'rightThigh', d: THIGH, badge: [87, 237], transform: MIRROR },
  { id: 'leftKnee', d: KNEE, badge: [66, 264] },
  { id: 'rightKnee', d: KNEE, badge: [82, 264], transform: MIRROR },
  { id: 'leftLeg', d: LEG, badge: [68, 289] },
  { id: 'rightLeg', d: LEG, badge: [80, 289], transform: MIRROR },
  { id: 'leftFoot', d: FOOT, badge: [62, 308] },
  { id: 'rightFoot', d: FOOT, badge: [86, 308], transform: MIRROR },
];

interface FullBodySvgProps {
  view: 'front' | 'back' | 'both';
  counts: Map<BodyRegionId, number>;
  max: number;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function FullBodySvg({ view, counts, max, selectedId, onSelect }: FullBodySvgProps) {
  const both = view === 'both';
  const canvasWidth = both ? 340 : WIDTH;
  const canvasHeight = both ? 350 : HEIGHT;

  return (
    <svg viewBox={`0 0 ${canvasWidth} ${canvasHeight}`} className="w-full" role="img" aria-label={both ? 'Front and back anatomical body injury map' : `${view} anatomical body injury map`}>
      <title>{both ? 'Front and back anatomical body injury map' : `${view} anatomical body injury map`}</title>
      {both ? (
        <>
          {renderFigure('front', 'translate(22 12) scale(.88)', 'front')}
          {renderFigure('back', 'translate(190 12) scale(.88)', 'back')}
          <text x="87" y="338" textAnchor="middle" fontSize="7" fontWeight="700" letterSpacing="1.1" fill="#64748b">FRONT</text>
          <text x="255" y="338" textAnchor="middle" fontSize="7" fontWeight="700" letterSpacing="1.1" fill="#64748b">BACK</text>
        </>
      ) : renderFigure(view, undefined, view)}
    </svg>
  );

  function renderFigure(figureView: 'front' | 'back', transform: string | undefined, keyPrefix: string) {
    const regions = figureView === 'front' ? frontRegions : backRegions;
    const illustration = figureView === 'front' ? FRONT_ILLUSTRATION : BACK_ILLUSTRATION;

    return (
      <g key={keyPrefix} transform={transform}>
        <image href={illustration} x="0" y="0" width={WIDTH} height={HEIGHT} preserveAspectRatio="xMidYMid meet" aria-hidden="true" />
        {regions.map((region) => {
          const node = ANATOMY_NODES[region.id];
          if (!node) return null;
          return (
            <AnatomyZone
              key={`${keyPrefix}-${region.id}`}
              node={node}
              geometry={{ shape: 'path', d: region.d, badge: region.badge, transform: region.transform }}
              count={counts.get(region.id) ?? 0}
              max={max}
              selected={selectedId === region.id}
              onSelect={onSelect}
            />
          );
        })}
      </g>
    );
  }
}
