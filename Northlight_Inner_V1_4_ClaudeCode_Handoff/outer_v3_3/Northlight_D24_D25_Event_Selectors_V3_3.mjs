/**
 * Northlight V3.3 — READ-ONLY reference selectors; no repository integration claimed.
 * Inputs are explicit canonical projections supplied by a repository adapter.
 * Never mutate VoyageCampaign.active(), a cloned playerView, or source evidence here.
 */
export const H2_SHIFT_EVENT_ID = 'H2_CRATE_SHIFT_D24_1030';
export const D24_SAM_EVIDENCE_ID = 'EV_D24_SAM_CARGO_NOTE';
export const D25_DELAYED_EVIDENCE_ID = 'EV_D25_H2_DELAYED_OBSERVATION';

/**
 * @param {{ h2State:string, day23Baseline: {exists:boolean,markedBy?:string,sourceEvidenceId?:string},
 * offshoreRollAt1030:boolean, h2ToolSecureStartedBy1030:boolean }} p
 * @returns {{occurred:boolean, reason:string}}
 */
export function determinePhysicalShift1030(p) {
  if (p.h2State !== 'INSPECTED_UNRESOLVED') return {occurred:false,reason:'no-known-unsecured-frame'};
  if (!p.day23Baseline?.exists || p.day23Baseline.markedBy !== 'SAM' || !p.day23Baseline.sourceEvidenceId) {
    return {occurred:false,reason:'no-proven-day23-crate-baseline'};
  }
  if (!p.offshoreRollAt1030) return {occurred:false,reason:'no-specified-rolling-conditions'};
  if (p.h2ToolSecureStartedBy1030) return {occurred:false,reason:'tool-work-already-started'};
  return {occurred:true,reason:'scripted-conditional-small-shift'};
}

/** Sam's Reserve status NEVER implies a free teleportation to Hold 2. */
export function determineSamObservation1030({physicalShiftOccurred, samDay24Assignment, swellObservationLocation, reservePassageEvidence}) {
  if (!physicalShiftOccurred) return {observed:false,source:null};
  if (samDay24Assignment === 'D24-SWELL' && swellObservationLocation === 'HOLD2_APPROACH') {
    return {observed:true,source:'SWELL_NEAR_H2'};
  }
  if (samDay24Assignment === null && reservePassageEvidence?.confirmed === true &&
    reservePassageEvidence.actor === 'SAM' && reservePassageEvidence.day === 24 &&
    reservePassageEvidence.time === '10:30' && reservePassageEvidence.location === 'HOLD2_COMPANIONWAY') {
    return {observed:true,source:'RESERVE_PASSAGE'};
  }
  return {observed:false,source:null};
}

export function determineDelayedDiscoveryDay25({physicalShiftOccurred, observedDay24, day23Baseline, actualDay25H2PositionCheckCompleted, actualInspector}) {
  return Boolean(physicalShiftOccurred && !observedDay24 && day23Baseline?.exists &&
    actualDay25H2PositionCheckCompleted && actualInspector === 'MAREK');
}

/**
 * Canonical screen state at 11:30 ST (never reading an afternoon settlement).
 * @param {{isReconciled:boolean,signedDay:number|null,approvedReconciledWindow:string|null,roughWindow:string|null}} eta
 */
export function selectEtaFor1130(eta) {
  const validWindow = typeof eta.approvedReconciledWindow === 'string' && eta.approvedReconciledWindow.trim().length > 0;
  const verified = Boolean(eta.isReconciled && eta.signedDay === 24 && validWindow);
  const rough = !verified && typeof eta.roughWindow === 'string' && eta.roughWindow.trim().length > 0;
  return {hasVerifiedEtaAt1130:verified,hasRoughEtaAt1130:rough,displayState:verified?'VERIFIED':rough?'ROUGH':'NO_WINDOW'};
}
export function selectReceivingRound1({eta,choiceId}) {
  const s = selectEtaFor1130(eta);
  if (!['RECEIVING_NOW','TENTATIVE'].includes(choiceId)) throw new Error('Unknown Round-1 choice');
  const option1StringId = s.hasVerifiedEtaAt1130 ? 'NL_D25_04_011' :
     s.hasRoughEtaAt1130 ? 'NL_D25_04_058' : 'NL_D25_04_059';
  return {option1StringId,option2StringId:'NL_D25_04_012',branch:choiceId==='TENTATIVE'?'C':s.hasVerifiedEtaAt1130?'A':'B',...s};
}
export function selectMarekMandatoryDay25({day,hold2Resolved,seaChestResolved}) {
  if (day!==25) throw new Error('Mandatory selector is scoped to Day25');
  if (hold2Resolved && seaChestResolved) return {lock:'FREE',mandatoryCore:null};
  if (!hold2Resolved && !seaChestResolved) return {lock:'LOCKED_DUAL_CHOOSE',mandatoryCore:null};
  return {lock:'LOCKED_SINGLE',mandatoryCore:hold2Resolved?'SEA_CHEST':'HOLD2'};
}
/** Chosen approved A2/B2. Only after actual completion, not at dispatch time. */
export function selectMarekH2CompletionLine({toolSecureDone,day25EntryH2State,seaChestResolved}) {
  if (!toolSecureDone) return null;
  if (day25EntryH2State === 'NOT_INSPECTED') return 'NL_D25_06_001';
  return seaChestResolved ? 'NL_D25_06_002' : 'NL_D25_06_009';
}
/**
 * Event/knowledge split for controlled store mutation through repository APIs ONLY.
 * Generate at most one of each event/evidence ID, using atomic commit + idempotency guards.
 * Do not run this function every render without a persisted once-only event clock.
 */
export function plan1030Events(p) {
  const physical=determinePhysicalShift1030(p);
  const observation=determineSamObservation1030({...p,physicalShiftOccurred:physical.occurred});
  return {
    physicalEvent:physical.occurred ? {id:H2_SHIFT_EVENT_ID,day:24,time:'10:30',internalOnly:true,cargoDamage:false} : null,
    observed:observation.observed,
    observedSource:observation.source,
    publicEvidence:observation.observed ? {id:D24_SAM_EVIDENCE_ID,day:24,time:'10:30',observedBy:'SAM',source:observation.source,interiorCargoStatus:'UNKNOWN'} : null
  };
}
