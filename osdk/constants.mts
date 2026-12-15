export const REPO_FULL_NAME = "cloud-itonami/app-itonami-mitooshi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-mitooshi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mitooshiforecastingobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMitooshi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mitooshi Probabilistic Forecasting Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for leak-free distribution forecasting, calibration gating, and resilience promotion decisions in the Mitooshi observatory." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mitooshi-forecasting-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeriesObservation": "observationId",
  "ForecastDistribution": "forecastId",
  "CalibrationReport": "reportId",
  "PromotionDecision": "decisionId",
  "ResearchInfluenceObservation": "influenceId",
  "ModelUpdateAttestation": "attestationId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-series-observation": {
    "objectType": "SeriesObservation",
    "primaryKey": "observationId"
  },
  "generate-forecast-distribution": {
    "objectType": "ForecastDistribution",
    "primaryKey": "forecastId"
  },
  "evaluate-calibration-report": {
    "objectType": "CalibrationReport",
    "primaryKey": "reportId"
  },
  "record-promotion-decision": {
    "objectType": "PromotionDecision",
    "primaryKey": "decisionId"
  },
  "attest-model-update": {
    "objectType": "ModelUpdateAttestation",
    "primaryKey": "attestationId"
  },
  "record-research-influence": {
    "objectType": "ResearchInfluenceObservation",
    "primaryKey": "influenceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
