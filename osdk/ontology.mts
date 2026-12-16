import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeriesObservation = defineObject({
  apiName: "SeriesObservation",
  displayName: "Series Observation",
  pluralDisplayName: "Series Observations",
  description: "A time-series data point ingested with strict information-boundary metadata to prevent lookahead bias.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    seriesKey: str(),
    observedValue: dbl(),
    informationBoundary: ts(),
    ingestedAt: ts(),
    isVerified: bool(),
    forecastId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForecastDistribution = defineObject({
  apiName: "ForecastDistribution",
  displayName: "Forecast Distribution",
  pluralDisplayName: "Forecast Distributions",
  description: "A probabilistic forecast represented as a distribution rather than a point estimate, used for resilience analysis.",
  primaryKeyPropertyApiName: "forecastId",
  titlePropertyApiName: "forecastId",
  implementsInterfaces: interfaceMapping,
  properties: {
    forecastId: str(),
    targetSeriesKey: str(),
    distributionType: str(),
    horizonTimestamp: ts(),
    modelVersion: str(),
    generatedAt: ts(),
    reportId: str(),
    attestationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationReport = defineObject({
  apiName: "CalibrationReport",
  displayName: "Calibration Report",
  pluralDisplayName: "Calibration Reports",
  description: "An evaluation artifact scoring a forecast distribution against realized observations using proper scoring rules.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    forecastId: str(),
    scoringRule: str(),
    scoreValue: dbl(),
    baselineScore: dbl(),
    passesGate: bool(),
    evaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelUpdateAttestation = defineObject({
  apiName: "ModelUpdateAttestation",
  displayName: "Model Update Attestation",
  pluralDisplayName: "Model Update Attestations",
  description: "An operator-gated attestation that a model update has been reviewed and authorized without server-held signing keys.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    modelVersion: str(),
    previousVersion: str(),
    operatorId: str(),
    attestedAt: ts(),
    isAuthorized: bool(),
    decisionId: str(),
    influenceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPromotionDecision = defineObject({
  apiName: "PromotionDecision",
  displayName: "Promotion Decision",
  pluralDisplayName: "Promotion Decisions",
  description: "An operator-gated decision record determining whether a model or forecast artifact is promoted to production use.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    artifactId: str(),
    decisionOutcome: str(),
    rationale: str(),
    decidedAt: ts(),
    isFinal: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    sourceProvenance: str(),
    influenceType: str(),
    affectedModelVersion: str(),
    observedAt: ts(),
    isAuditOnly: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkForecastForSeries = defineLink({
  apiName: "forecastForSeries",
  one: {
    object: objForecastDistribution,
    metadata: {
      apiName: "targetObservations",
      displayName: "targetObservations",
      pluralDisplayName: "targetObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeriesObservation,
    metadata: {
      apiName: "forecasts",
      displayName: "forecasts",
      pluralDisplayName: "forecasts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "forecastId",
});

export const linkCalibratesForecast = defineLink({
  apiName: "calibratesForecast",
  one: {
    object: objCalibrationReport,
    metadata: {
      apiName: "evaluatedForecasts",
      displayName: "evaluatedForecasts",
      pluralDisplayName: "evaluatedForecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDistribution,
    metadata: {
      apiName: "calibrationReports",
      displayName: "calibrationReports",
      pluralDisplayName: "calibrationReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reportId",
});

export const linkAttestsModelUpdate = defineLink({
  apiName: "attestsModelUpdate",
  one: {
    object: objModelUpdateAttestation,
    metadata: {
      apiName: "attestedForecasts",
      displayName: "attestedForecasts",
      pluralDisplayName: "attestedForecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForecastDistribution,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attestationId",
});

export const linkPromotesArtifact = defineLink({
  apiName: "promotesArtifact",
  one: {
    object: objPromotionDecision,
    metadata: {
      apiName: "promotedAttestations",
      displayName: "promotedAttestations",
      pluralDisplayName: "promotedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelUpdateAttestation,
    metadata: {
      apiName: "promotionDecisions",
      displayName: "promotionDecisions",
      pluralDisplayName: "promotionDecisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkInfluencesModel = defineLink({
  apiName: "influencesModel",
  one: {
    object: objResearchInfluenceObservation,
    metadata: {
      apiName: "influencedAttestations",
      displayName: "influencedAttestations",
      pluralDisplayName: "influencedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelUpdateAttestation,
    metadata: {
      apiName: "influenceObservations",
      displayName: "influenceObservations",
      pluralDisplayName: "influenceObservations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "influenceId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mitooshiForecastingObservatoryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mitooshiForecastingObservatoryGovernedRecords",
      displayName: "mitooshiForecastingObservatoryGovernedRecords",
      pluralDisplayName: "mitooshiForecastingObservatoryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeriesObservation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "mitooshiForecastingObservatoryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mitooshiForecastingObservatoryDomainItems",
      displayName: "mitooshiForecastingObservatoryDomainItems",
      pluralDisplayName: "mitooshiForecastingObservatoryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeriesObservation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestSeriesObservation = defineCreateObjectAction({
  objectType: objSeriesObservation,
  apiName: "ingest-series-observation",
  displayName: "Ingest Series Observation",
  description: "Records a new time-series observation with information-boundary validation to prevent lookahead bias.",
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
  description: "Produces a probabilistic forecast distribution from calibrated model parameters and historical observations.",
  status: "active",
  parameterConfiguration: {
    forecastId: reqStr(),
    targetSeriesKey: reqStr(),
    distributionType: reqStr(),
    horizonTimestamp: reqTs(),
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
  description: "Scores a forecast distribution against realized observations using proper scoring rules and applies the calibration gate.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    forecastId: reqStr(),
    scoringRule: reqStr(),
    scoreValue: reqDbl(),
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
  description: "Records an operator-gated attestation authorizing a model version update without server-held signing keys.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    modelVersion: reqStr(),
    previousVersion: reqStr(),
    operatorId: reqStr(),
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
  description: "Logs an operator-gated decision to promote, reject, or defer an artifact for production use.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    artifactId: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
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
  description: "Captures an audit-only observation of how research provenance influenced a model update, enforcing never-a-person constraints.",
  status: "active",
  parameterConfiguration: {
    influenceId: reqStr(),
    sourceProvenance: reqStr(),
    influenceType: reqStr(),
    affectedModelVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
