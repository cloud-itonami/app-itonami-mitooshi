import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-mitooshi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeriesObservation = defineObject({
  apiName: "SeriesObservation",
  displayName: "Series Observation",
  pluralDisplayName: "Series Observations",
  description: "A time-series data point ingested with an explicit information boundary timestamp, used as ground truth for forecast evaluation.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    seriesKey: str(),
    observedValue: dbl(),
    informationBoundary: ts(),
    observationTimestamp: ts(),
    ingestSource: str(),
    forecastId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForecastDistribution = defineObject({
  apiName: "ForecastDistribution",
  displayName: "Forecast Distribution",
  pluralDisplayName: "Forecast Distributions",
  description: "A probabilistic distribution forecast produced by a model, never asserted as a point estimate.",
  primaryKeyPropertyApiName: "forecastId",
  titlePropertyApiName: "forecastId",
  implementsInterfaces: interfaceMapping,
  properties: {
    forecastId: str(),
    modelVersion: str(),
    distributionType: str(),
    horizonDays: int(),
    informationBoundary: ts(),
    isPublished: bool(),
    reportId: str(),
    observationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationReport = defineObject({
  apiName: "CalibrationReport",
  displayName: "Calibration Report",
  pluralDisplayName: "Calibration Reports",
  description: "Evaluation of a forecast distribution against observed series data using proper scoring rules, verifying calibration and skill against baseline.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    forecastId: str(),
    scoringRule: str(),
    calibrationScore: dbl(),
    skillScore: dbl(),
    baselineScore: dbl(),
    evaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPromotionDecision = defineObject({
  apiName: "PromotionDecision",
  displayName: "Promotion Decision",
  pluralDisplayName: "Promotion Decisions",
  description: "An operator-gated decision to promote or reject a model update based on calibration and skill thresholds.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    modelVersion: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResearchInfluenceObservation = defineObject({
  apiName: "ResearchInfluenceObservation",
  displayName: "Research Influence Observation",
  pluralDisplayName: "Research Influence Observations",
  description: "An audit-only observation tracking how research findings influence model updates, with mandatory provenance and never-a-person constraints.",
  primaryKeyPropertyApiName: "influenceId",
  titlePropertyApiName: "influenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    influenceId: str(),
    sourceReference: str(),
    affectedModelVersion: str(),
    influenceType: str(),
    observedAt: ts(),
    isAuditOnly: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelUpdateAttestation = defineObject({
  apiName: "ModelUpdateAttestation",
  displayName: "Model Update Attestation",
  pluralDisplayName: "Model Update Attestations",
  description: "A cryptographically verifiable attestation that a model update occurred through proper calibration and promotion gates.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    modelVersion: str(),
    previousVersion: str(),
    signedAt: ts(),
    hasServerKey: bool(),
    verificationStatus: str(),
    decisionId: str(),
    influenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkForecastEvaluatesObservation = defineLink({
  apiName: "forecastEvaluatesObservation",
  one: {
    object: objForecastDistribution,
    metadata: {
      apiName: "evaluatingForecasts",
      displayName: "evaluatingForecasts",
      pluralDisplayName: "evaluatingForecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeriesObservation,
    metadata: {
      apiName: "evaluatedObservations",
      displayName: "evaluatedObservations",
      pluralDisplayName: "evaluatedObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "forecastId",
});

export const linkCalibrationEvaluatesForecast = defineLink({
  apiName: "calibrationEvaluatesForecast",
  one: {
    object: objCalibrationReport,
    metadata: {
      apiName: "evaluatingReports",
      displayName: "evaluatingReports",
      pluralDisplayName: "evaluatingReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDistribution,
    metadata: {
      apiName: "evaluatedForecast",
      displayName: "evaluatedForecast",
      pluralDisplayName: "evaluatedForecast",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkPromotionDecidesModelUpdate = defineLink({
  apiName: "promotionDecidesModelUpdate",
  one: {
    object: objPromotionDecision,
    metadata: {
      apiName: "decidingPromotions",
      displayName: "decidingPromotions",
      pluralDisplayName: "decidingPromotions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelUpdateAttestation,
    metadata: {
      apiName: "decidedAttestation",
      displayName: "decidedAttestation",
      pluralDisplayName: "decidedAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkInfluenceTracksModelVersion = defineLink({
  apiName: "influenceTracksModelVersion",
  one: {
    object: objResearchInfluenceObservation,
    metadata: {
      apiName: "trackingInfluences",
      displayName: "trackingInfluences",
      pluralDisplayName: "trackingInfluences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelUpdateAttestation,
    metadata: {
      apiName: "influencedAttestation",
      displayName: "influencedAttestation",
      pluralDisplayName: "influencedAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "influenceId",
});

export const linkObservationFeedsForecast = defineLink({
  apiName: "observationFeedsForecast",
  one: {
    object: objSeriesObservation,
    metadata: {
      apiName: "feedingObservations",
      displayName: "feedingObservations",
      pluralDisplayName: "feedingObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDistribution,
    metadata: {
      apiName: "fedForecast",
      displayName: "fedForecast",
      pluralDisplayName: "fedForecast",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const actionIngestSeriesObservation = defineCreateObjectAction({
  objectType: objSeriesObservation,
  apiName: "ingest-series-observation",
  displayName: "Ingest Series Observation",
  description: "Record a new time-series observation with its information boundary timestamp, enforcing that the observation occurs strictly after the forecast boundary.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    seriesKey: reqStr(),
    observedValue: reqDbl(),
    informationBoundary: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateForecastDistribution = defineCreateObjectAction({
  objectType: objForecastDistribution,
  apiName: "generate-forecast-distribution",
  displayName: "Generate Forecast Distribution",
  description: "Produce a new probabilistic distribution forecast from a model version, recording the information boundary and horizon.",
  status: "active",
  parameterConfiguration: {
    forecastId: reqStr(),
    modelVersion: reqStr(),
    distributionType: reqStr(),
    horizonDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCalibrationReport = defineCreateObjectAction({
  objectType: objCalibrationReport,
  apiName: "evaluate-calibration-report",
  displayName: "Evaluate Calibration Report",
  description: "Score a forecast distribution against observed series data using proper scoring rules, computing calibration and skill metrics.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    forecastId: reqStr(),
    scoringRule: reqStr(),
    calibrationScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPromotionDecision = defineCreateObjectAction({
  objectType: objPromotionDecision,
  apiName: "record-promotion-decision",
  displayName: "Record Promotion Decision",
  description: "Log an operator-gated decision to promote or reject a model update based on calibration and skill thresholds.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    modelVersion: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestModelUpdate = defineCreateObjectAction({
  objectType: objModelUpdateAttestation,
  apiName: "attest-model-update",
  displayName: "Attest Model Update",
  description: "Create a verifiable attestation that a model update passed calibration and promotion gates, with no server-held signing key.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    modelVersion: reqStr(),
    previousVersion: reqStr(),
    signedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordResearchInfluence = defineCreateObjectAction({
  objectType: objResearchInfluenceObservation,
  apiName: "record-research-influence",
  displayName: "Record Research Influence",
  description: "Log an audit-only observation of how research findings influenced a model update, with mandatory provenance.",
  status: "active",
  parameterConfiguration: {
    influenceId: reqStr(),
    sourceReference: reqStr(),
    affectedModelVersion: reqStr(),
    influenceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
