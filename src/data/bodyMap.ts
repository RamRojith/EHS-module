import type { Incident } from './types';

export type BodySide = 'left' | 'right' | 'center';

export type BodyRegionId =
  | 'head' | 'face' | 'neck'
  | 'leftShoulder' | 'rightShoulder'
  | 'leftArm' | 'rightArm' | 'leftHand' | 'rightHand'
  | 'chest' | 'abdomen' | 'waist' | 'upperBack' | 'lowerBack'
  | 'leftHip' | 'rightHip'
  | 'leftThigh' | 'rightThigh' | 'leftKnee' | 'rightKnee'
  | 'leftLeg' | 'rightLeg' | 'leftFoot' | 'rightFoot';

export type AnatomyKind =
  | 'body' | 'head' | 'face' | 'eye' | 'neck' | 'shoulder' | 'arm'
  | 'hand' | 'finger' | 'chest' | 'abdomen' | 'waist' | 'upperBack'
  | 'lowerBack' | 'hip' | 'thigh' | 'knee' | 'leg' | 'foot';

export type BodyView = 'front' | 'back' | 'both';

export interface BodyRegion {
  id: BodyRegionId;
  label: string;
  view: BodyView;
  side: BodySide;
  kind: AnatomyKind;
}

export interface AnatomyNode {
  id: string;
  label: string;
  parentId: string | null;
  topRegion: BodyRegionId;
  side: BodySide;
  view: BodyView;
  kind: AnatomyKind;
  children: string[];
}

export const BODY_REGIONS: BodyRegion[] = [
  { id: 'head', label: 'Head', view: 'both', side: 'center', kind: 'head' },
  { id: 'face', label: 'Face', view: 'front', side: 'center', kind: 'face' },
  { id: 'neck', label: 'Neck', view: 'both', side: 'center', kind: 'neck' },
  { id: 'leftShoulder', label: 'Left Shoulder', view: 'both', side: 'left', kind: 'shoulder' },
  { id: 'rightShoulder', label: 'Right Shoulder', view: 'both', side: 'right', kind: 'shoulder' },
  { id: 'leftArm', label: 'Left Arm', view: 'both', side: 'left', kind: 'arm' },
  { id: 'rightArm', label: 'Right Arm', view: 'both', side: 'right', kind: 'arm' },
  { id: 'leftHand', label: 'Left Hand', view: 'both', side: 'left', kind: 'hand' },
  { id: 'rightHand', label: 'Right Hand', view: 'both', side: 'right', kind: 'hand' },
  { id: 'chest', label: 'Chest', view: 'front', side: 'center', kind: 'chest' },
  { id: 'abdomen', label: 'Abdomen', view: 'front', side: 'center', kind: 'abdomen' },
  { id: 'waist', label: 'Waist', view: 'front', side: 'center', kind: 'waist' },
  { id: 'upperBack', label: 'Upper Back', view: 'back', side: 'center', kind: 'upperBack' },
  { id: 'lowerBack', label: 'Lower Back', view: 'back', side: 'center', kind: 'lowerBack' },
  { id: 'leftHip', label: 'Left Hip', view: 'both', side: 'left', kind: 'hip' },
  { id: 'rightHip', label: 'Right Hip', view: 'both', side: 'right', kind: 'hip' },
  { id: 'leftThigh', label: 'Left Thigh', view: 'both', side: 'left', kind: 'thigh' },
  { id: 'rightThigh', label: 'Right Thigh', view: 'both', side: 'right', kind: 'thigh' },
  { id: 'leftKnee', label: 'Left Knee', view: 'both', side: 'left', kind: 'knee' },
  { id: 'rightKnee', label: 'Right Knee', view: 'both', side: 'right', kind: 'knee' },
  { id: 'leftLeg', label: 'Left Leg', view: 'both', side: 'left', kind: 'leg' },
  { id: 'rightLeg', label: 'Right Leg', view: 'both', side: 'right', kind: 'leg' },
  { id: 'leftFoot', label: 'Left Foot', view: 'both', side: 'left', kind: 'foot' },
  { id: 'rightFoot', label: 'Right Foot', view: 'both', side: 'right', kind: 'foot' },
];

export const BODY_REGION_LABEL = Object.fromEntries(BODY_REGIONS.map((region) => [region.id, region.label])) as Record<BodyRegionId, string>;

interface DetailSpec {
  key: string;
  label: string;
  side?: BodySide;
  kind?: AnatomyKind;
  children?: DetailSpec[];
}

function fingerChildren(hasMiddle: boolean): DetailSpec[] {
  return [
    { key: 'fingertip', label: 'Fingertip / distal region' },
    { key: 'distal', label: 'Distal phalanx' },
    ...(hasMiddle
      ? [
          { key: 'dip', label: 'Distal interphalangeal joint' },
          { key: 'middle', label: 'Middle phalanx' },
          { key: 'pip', label: 'Proximal interphalangeal joint' },
        ]
      : [{ key: 'ip', label: 'Interphalangeal joint' }]),
    { key: 'proximal', label: 'Proximal phalanx' },
    { key: 'mcp', label: 'Metacarpophalangeal joint' },
    { key: 'base', label: 'Base of finger' },
  ];
}

const eyeChildren: DetailSpec[] = [
  { key: 'upperEyelid', label: 'Upper eyelid' },
  { key: 'lowerEyelid', label: 'Lower eyelid' },
  { key: 'eyeball', label: 'Eyeball / eye region' },
  { key: 'innerCorner', label: 'Inner corner' },
  { key: 'outerCorner', label: 'Outer corner' },
];

const DETAIL_TEMPLATES: Record<string, DetailSpec[]> = {
  head: [
    { key: 'backOfHead', label: 'Back of head' },
    { key: 'scalp', label: 'Scalp' },
    { key: 'forehead', label: 'Forehead' },
    { key: 'face', label: 'Face' },
    { key: 'eyes', label: 'Eyes' },
    { key: 'ears', label: 'Ears' },
    { key: 'nose', label: 'Nose' },
    { key: 'mouth', label: 'Mouth' },
    { key: 'jaw', label: 'Jaw' },
    { key: 'chin', label: 'Chin' },
    { key: 'neckFront', label: 'Neck front' },
    { key: 'neckBack', label: 'Neck back' },
    { key: 'neckLeft', label: 'Left side of neck', side: 'left' },
    { key: 'neckRight', label: 'Right side of neck', side: 'right' },
  ],
  face: [
    { key: 'forehead', label: 'Forehead' },
    { key: 'leftTemple', label: 'Left temple', side: 'left' },
    { key: 'rightTemple', label: 'Right temple', side: 'right' },
    { key: 'leftEye', label: 'Left eye', side: 'left', kind: 'eye', children: eyeChildren },
    { key: 'rightEye', label: 'Right eye', side: 'right', kind: 'eye', children: eyeChildren },
    { key: 'leftEyebrow', label: 'Left eyebrow', side: 'left' },
    { key: 'rightEyebrow', label: 'Right eyebrow', side: 'right' },
    { key: 'noseBridge', label: 'Nose bridge' },
    { key: 'noseTip', label: 'Nose tip' },
    { key: 'leftCheek', label: 'Left cheek', side: 'left' },
    { key: 'rightCheek', label: 'Right cheek', side: 'right' },
    { key: 'upperLip', label: 'Upper lip' },
    { key: 'lowerLip', label: 'Lower lip' },
    { key: 'mouth', label: 'Mouth' },
    { key: 'chin', label: 'Chin' },
    { key: 'leftJaw', label: 'Left jaw', side: 'left' },
    { key: 'rightJaw', label: 'Right jaw', side: 'right' },
    { key: 'leftEar', label: 'Left ear', side: 'left' },
    { key: 'rightEar', label: 'Right ear', side: 'right' },
  ],
  neck: [
    { key: 'front', label: 'Neck front' },
    { key: 'back', label: 'Neck back' },
    { key: 'left', label: 'Left side of neck', side: 'left' },
    { key: 'right', label: 'Right side of neck', side: 'right' },
    { key: 'throat', label: 'Throat' },
    { key: 'nape', label: 'Nape' },
  ],
  shoulder: [
    { key: 'collarbone', label: 'Collarbone' },
    { key: 'shoulderJoint', label: 'Shoulder joint' },
    { key: 'deltoid', label: 'Deltoid / shoulder cap' },
    { key: 'shoulderBlade', label: 'Shoulder blade' },
    { key: 'upperArm', label: 'Upper arm' },
  ],
  arm: [
    { key: 'shoulder', label: 'Shoulder' },
    { key: 'upperArm', label: 'Upper arm' },
    { key: 'elbow', label: 'Elbow' },
    { key: 'forearm', label: 'Forearm' },
    { key: 'wrist', label: 'Wrist' },
  ],
  hand: [
    { key: 'palm', label: 'Palm' },
    { key: 'backOfHand', label: 'Back of hand' },
    { key: 'wrist', label: 'Wrist' },
    { key: 'thumb', label: 'Thumb', kind: 'finger', children: fingerChildren(false) },
    { key: 'index', label: 'Index finger', kind: 'finger', children: fingerChildren(true) },
    { key: 'middle', label: 'Middle finger', kind: 'finger', children: fingerChildren(true) },
    { key: 'ring', label: 'Ring finger', kind: 'finger', children: fingerChildren(true) },
    { key: 'little', label: 'Little finger', kind: 'finger', children: fingerChildren(true) },
  ],
  chest: [
    { key: 'collarbone', label: 'Collarbone' },
    { key: 'leftPectoral', label: 'Left pectoral region', side: 'left' },
    { key: 'rightPectoral', label: 'Right pectoral region', side: 'right' },
    { key: 'sternum', label: 'Sternum' },
    { key: 'leftRibs', label: 'Left ribs', side: 'left' },
    { key: 'rightRibs', label: 'Right ribs', side: 'right' },
  ],
  abdomen: [
    { key: 'upperAbdomen', label: 'Upper abdomen' },
    { key: 'lowerAbdomen', label: 'Lower abdomen' },
    { key: 'leftFlank', label: 'Left flank', side: 'left' },
    { key: 'rightFlank', label: 'Right flank', side: 'right' },
    { key: 'navel', label: 'Navel' },
    { key: 'waist', label: 'Waist' },
  ],
  waist: [
    { key: 'leftFlank', label: 'Left flank', side: 'left' },
    { key: 'rightFlank', label: 'Right flank', side: 'right' },
    { key: 'lowerAbdomen', label: 'Lower abdomen' },
    { key: 'lowerBack', label: 'Lower back' },
    { key: 'navel', label: 'Navel' },
  ],
  upperBack: [
    { key: 'upperBack', label: 'Upper back' },
    { key: 'middleBack', label: 'Middle back' },
    { key: 'spine', label: 'Spine' },
    { key: 'leftShoulderBlade', label: 'Left shoulder blade', side: 'left' },
    { key: 'rightShoulderBlade', label: 'Right shoulder blade', side: 'right' },
  ],
  lowerBack: [
    { key: 'lowerBack', label: 'Lower back' },
    { key: 'spine', label: 'Spine' },
    { key: 'leftFlank', label: 'Left flank', side: 'left' },
    { key: 'rightFlank', label: 'Right flank', side: 'right' },
    { key: 'sacrum', label: 'Sacrum' },
  ],
  hip: [
    { key: 'hipJoint', label: 'Hip joint' },
    { key: 'groin', label: 'Groin' },
    { key: 'flank', label: 'Flank' },
    { key: 'upperThigh', label: 'Upper thigh' },
  ],
  thigh: [
    { key: 'frontThigh', label: 'Front of thigh' },
    { key: 'backThigh', label: 'Back of thigh' },
    { key: 'innerThigh', label: 'Inner thigh' },
    { key: 'outerThigh', label: 'Outer thigh' },
    { key: 'hip', label: 'Hip' },
    { key: 'knee', label: 'Knee' },
  ],
  knee: [
    { key: 'kneecap', label: 'Kneecap' },
    { key: 'frontKnee', label: 'Front of knee' },
    { key: 'behindKnee', label: 'Behind the knee' },
    { key: 'innerKnee', label: 'Inner knee' },
    { key: 'outerKnee', label: 'Outer knee' },
  ],
  leg: [
    { key: 'shin', label: 'Shin' },
    { key: 'calf', label: 'Calf' },
    { key: 'ankle', label: 'Ankle' },
    { key: 'heel', label: 'Heel' },
    { key: 'foot', label: 'Foot' },
    { key: 'toes', label: 'Toes' },
  ],
  foot: [
    { key: 'top', label: 'Top of foot' },
    { key: 'sole', label: 'Sole' },
    { key: 'heel', label: 'Heel' },
    { key: 'ankle', label: 'Ankle' },
    { key: 'bigToe', label: 'Big toe' },
    { key: 'secondToe', label: 'Second toe' },
    { key: 'thirdToe', label: 'Third toe' },
    { key: 'fourthToe', label: 'Fourth toe' },
    { key: 'littleToe', label: 'Little toe' },
  ],
};

const TEMPLATE_FOR_REGION: Record<BodyRegionId, string> = {
  head: 'head',
  face: 'face',
  neck: 'neck',
  leftShoulder: 'shoulder',
  rightShoulder: 'shoulder',
  leftArm: 'arm',
  rightArm: 'arm',
  leftHand: 'hand',
  rightHand: 'hand',
  chest: 'chest',
  abdomen: 'abdomen',
  waist: 'waist',
  upperBack: 'upperBack',
  lowerBack: 'lowerBack',
  leftHip: 'hip',
  rightHip: 'hip',
  leftThigh: 'thigh',
  rightThigh: 'thigh',
  leftKnee: 'knee',
  rightKnee: 'knee',
  leftLeg: 'leg',
  rightLeg: 'leg',
  leftFoot: 'foot',
  rightFoot: 'foot',
};

export const ANATOMY_NODES: Record<string, AnatomyNode> = {};

function addChildren(parent: AnatomyNode, specs: DetailSpec[], inheritedKind: AnatomyKind) {
  for (const spec of specs) {
    const id = `${parent.id}.${spec.key}`;
    const node: AnatomyNode = {
      id,
      label: spec.label,
      parentId: parent.id,
      topRegion: parent.topRegion,
      side: spec.side ?? parent.side,
      view: parent.view,
      kind: spec.kind ?? inheritedKind,
      children: [],
    };
    ANATOMY_NODES[id] = node;
    parent.children.push(id);
    if (spec.children?.length) addChildren(node, spec.children, node.kind);
  }
}

for (const region of BODY_REGIONS) {
  const node: AnatomyNode = {
    id: region.id,
    label: region.label,
    parentId: null,
    topRegion: region.id,
    side: region.side,
    view: region.view,
    kind: region.kind,
    children: [],
  };
  ANATOMY_NODES[region.id] = node;
  addChildren(node, DETAIL_TEMPLATES[TEMPLATE_FOR_REGION[region.id]] ?? [], region.kind);
}

export function getAnatomyNode(id: string | null | undefined): AnatomyNode | null {
  return id ? ANATOMY_NODES[id] ?? null : null;
}

export function anatomyChildren(id: string): AnatomyNode[] {
  return (ANATOMY_NODES[id]?.children ?? []).map((child) => ANATOMY_NODES[child]).filter(Boolean);
}

export function anatomyPath(id: string): AnatomyNode[] {
  const path: AnatomyNode[] = [];
  let node: AnatomyNode | undefined = ANATOMY_NODES[id];
  while (node) {
    path.unshift(node);
    node = node.parentId ? ANATOMY_NODES[node.parentId] : undefined;
  }
  return path;
}

export function anatomyPathLabel(id: string, separator = ' \u2192 '): string {
  return anatomyPath(id).map((node) => node.label).join(separator);
}

export function anatomyDepth(id: string): number {
  return Math.max(0, anatomyPath(id).length - 1);
}

export function anatomySideLabel(id: string): string {
  const side = ANATOMY_NODES[id]?.side;
  if (side === 'left') return 'Left';
  if (side === 'right') return 'Right';
  return 'Center';
}

export function swapAnatomySide(id: string): string | null {
  const parts = id.split('.');
  const index = parts.findIndex((part) => part.startsWith('left') || part.startsWith('right'));
  if (index === -1) return null;
  const part = parts[index];
  const swapped = part.startsWith('left')
    ? `right${part.slice(4)}`
    : `left${part.slice(5)}`;
  const candidate = [...parts.slice(0, index), swapped, ...parts.slice(index + 1)].join('.');
  return ANATOMY_NODES[candidate] ? candidate : null;
}

function normalizePart(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function sideRegions(normalized: string, left: BodyRegionId, right: BodyRegionId): BodyRegionId[] {
  if (normalized.includes('left')) return [left];
  if (normalized.includes('right')) return [right];
  return [left, right];
}

export function regionsForInjuryPart(part: string | null | undefined): BodyRegionId[] {
  if (!part) return [];
  const n = normalizePart(part);
  const out: BodyRegionId[] = [];
  const has = (value: string) => n.includes(value);
  if (has('head') || has('forehead') || has('skull') || has('scalp')) out.push('head');
  if (has('face') || has('eye') || has('nose') || has('jaw') || has('chin') || has('mouth') || has('lip') || has('cheek') || has('temple') || has('ear') || has('brow')) out.push('face');
  if (has('neck') || has('throat') || has('nape')) out.push('neck');
  if (has('shoulder')) out.push(...sideRegions(n, 'leftShoulder', 'rightShoulder'));
  if (has('collarbone') || has('clavicle') || has('chest') || has('rib') || has('sternum') || has('pectoral')) out.push('chest');
  if (has('abdomen') || has('stomach') || has('navel')) out.push('abdomen');
  if (has('waist')) out.push('waist');
  if (has('upper back') || has('middle back') || has('shoulder blade')) out.push('upperBack');
  if (has('lower back') || has('lumbar') || has('sacrum')) out.push('lowerBack');
  if (has('back') && !has('upper back') && !has('lower back') && !has('middle back')) out.push('upperBack', 'lowerBack');
  if (has('hip') || has('groin') || has('flank')) out.push(...sideRegions(n, 'leftHip', 'rightHip'));
  if (has('thigh')) out.push(...sideRegions(n, 'leftThigh', 'rightThigh'));
  if (has('knee') || has('kneecap')) out.push(...sideRegions(n, 'leftKnee', 'rightKnee'));
  if (has('shin') || has('calf')) out.push(...sideRegions(n, 'leftLeg', 'rightLeg'));
  if (has('ankle')) out.push(...sideRegions(n, 'leftFoot', 'rightFoot'), ...sideRegions(n, 'leftLeg', 'rightLeg'));
  if (has('heel') || has('foot') || has('sole') || has('toe')) out.push(...sideRegions(n, 'leftFoot', 'rightFoot'));
  if (has('hand') || has('finger') || has('thumb') || has('palm')) out.push(...sideRegions(n, 'leftHand', 'rightHand'));
  if (has('wrist')) out.push(...sideRegions(n, 'leftHand', 'rightHand'));
  if (has('forearm') || has('elbow') || has('arm') || has('bicep')) out.push(...sideRegions(n, 'leftArm', 'rightArm'));
  return [...new Set(out)];
}

export function injuryPartsOf(incident: Pick<Incident, 'injuryPart' | 'injuryParts'>): string[] {
  if (incident.injuryParts?.length) return incident.injuryParts;
  if (!incident.injuryPart) return [];
  return incident.injuryPart.split(',').map((part) => part.trim()).filter(Boolean);
}

export function incidentRegions(incident: Pick<Incident, 'injuryPart' | 'injuryParts'>): BodyRegionId[] {
  return [...new Set(injuryPartsOf(incident).flatMap((part) => regionsForInjuryPart(part)))];
}

export function injuryPartLabel(incident: Pick<Incident, 'injuryPart' | 'injuryParts'>): string {
  return injuryPartsOf(incident).join(', ') || '\u2014';
}

/**
 * Anatomy sub-regions that the recorded free-text body part names explicitly
 * (e.g. "Forearm" -> arm.forearm). Anything not named stays unspecified.
 */
const DETAILED_KEYWORDS: Record<string, string[]> = {
  scalp: ['scalp'],
  forehead: ['forehead'],
  temple: ['leftTemple', 'rightTemple'],
  eye: ['leftEye', 'rightEye', 'eyes'],
  brow: ['leftEyebrow', 'rightEyebrow'],
  ear: ['leftEar', 'rightEar', 'ears'],
  cheek: ['leftCheek', 'rightCheek'],
  nose: ['noseBridge', 'noseTip', 'nose'],
  mouth: ['mouth'],
  lip: ['upperLip', 'lowerLip'],
  chin: ['chin'],
  jaw: ['leftJaw', 'rightJaw', 'jaw'],
  throat: ['throat', 'front'],
  nape: ['nape', 'back'],
  collarbone: ['collarbone'],
  clavicle: ['collarbone'],
  sternum: ['sternum'],
  pectoral: ['leftPectoral', 'rightPectoral'],
  rib: ['leftRibs', 'rightRibs'],
  navel: ['navel'],
  flank: ['leftFlank', 'rightFlank', 'flank'],
  'shoulder blade': ['leftShoulderBlade', 'rightShoulderBlade'],
  spine: ['spine'],
  sacrum: ['sacrum'],
  lumbar: ['lowerBack'],
  groin: ['groin'],
  kneecap: ['kneecap'],
  shin: ['shin'],
  calf: ['calf'],
  ankle: ['ankle'],
  heel: ['heel'],
  sole: ['sole'],
  palm: ['palm'],
  wrist: ['wrist'],
  thumb: ['thumb'],
  forearm: ['forearm'],
  elbow: ['elbow'],
};

export function detailedNodesForInjuryPart(part: string | null | undefined): string[] {
  if (!part) return [];
  const n = normalizePart(part);
  const out = new Set<string>();
  for (const region of regionsForInjuryPart(part)) {
    for (const [word, keys] of Object.entries(DETAILED_KEYWORDS)) {
      if (!n.includes(word)) continue;
      for (const key of keys) {
        const candidate = `${region}.${key}`;
        if (ANATOMY_NODES[candidate]) out.add(candidate);
      }
    }
  }
  return [...out];
}

export function incidentLocationIds(incident: Pick<Incident, 'injuryLocationIds'>): string[] {
  return (incident.injuryLocationIds ?? []).filter((id) => Boolean(ANATOMY_NODES[id]));
}

/** Stored detailed ids plus details the recorded body part already names. */
export function incidentDetailedNodeIds(
  incident: Pick<Incident, 'injuryPart' | 'injuryParts' | 'injuryLocationIds'>,
): string[] {
  const ids = new Set<string>(incidentLocationIds(incident));
  for (const part of injuryPartsOf(incident)) {
    for (const id of detailedNodesForInjuryPart(part)) ids.add(id);
  }
  return [...ids];
}

export function incidentAnatomyNodeIds(
  incident: Pick<Incident, 'injuryPart' | 'injuryParts' | 'injuryLocationIds'>,
): string[] {
  const ids = new Set<string>();
  for (const region of incidentRegions(incident)) {
    for (const node of anatomyPath(region)) ids.add(node.id);
    if (region === 'leftShoulder' || region === 'rightShoulder') {
      const armRegion = region === 'leftShoulder' ? 'leftArm' : 'rightArm';
      const shoulderNode = `${armRegion}.shoulder`;
      for (const node of anatomyPath(shoulderNode)) ids.add(node.id);
    }
  }
  for (const location of incidentDetailedNodeIds(incident)) {
    for (const node of anatomyPath(location)) ids.add(node.id);
  }
  return [...ids];
}

export function incidentDetailedLocationLabel(
  incident: Pick<Incident, 'injuryPart' | 'injuryParts' | 'injuryLocationIds'>,
): string {
  const ids = incidentDetailedNodeIds(incident);
  if (!ids.length) return 'Unspecified at detailed level';
  return ids.map((id) => anatomyPathLabel(id)).join('; ');
}

export function incidentSideLabel(
  incident: Pick<Incident, 'injuryPart' | 'injuryParts' | 'injuryLocationIds'>,
): string {
  const ids = incidentDetailedNodeIds(incident);
  const nodes = ids.length
    ? ids
    : incidentRegions(incident).map((id) => id as string);
  if (!nodes.length) return '\u2014';
  const sides = [
    ...new Set(
      nodes.map((id) =>
        id in ANATOMY_NODES
          ? ANATOMY_NODES[id].side
          : BODY_REGIONS.find((region) => region.id === id)?.side ?? 'center',
      ),
    ),
  ];
  if (sides.length > 1) return 'Left / Right';
  return sides[0] === 'left' ? 'Left' : sides[0] === 'right' ? 'Right' : 'Center';
}

export function topRegionLabel(id: string): string {
  const node = ANATOMY_NODES[id];
  if (!node) return '';
  return BODY_REGION_LABEL[node.topRegion] ?? node.topRegion;
}
