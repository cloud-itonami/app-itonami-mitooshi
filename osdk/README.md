<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-mitooshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-mitooshi-v1`
- **Display Name**: Mitooshi Probabilistic Forecasting Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mitooshiForecastingObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mitooshiForecastingObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SeriesObservation` (PK: `observationId`) — A time-series data point ingested with strict information-boundary metadata to prevent lookahead bias.
- `ForecastDistribution` (PK: `forecastId`) — A probabilistic forecast represented as a distribution rather than a point estimate, used for resilience analysis.
- `CalibrationReport` (PK: `reportId`) — An evaluation artifact scoring a forecast distribution against realized observations using proper scoring rules.
- `ModelUpdateAttestation` (PK: `attestationId`) — An operator-gated attestation that a model update has been reviewed and authorized without server-held signing keys.
- `PromotionDecision` (PK: `decisionId`) — An operator-gated decision record determining whether a model or forecast artifact is promoted to production use.
- `ResearchInfluenceObservation` (PK: `influenceId`) — An audit-only observation tracking how research findings influence model updates, with mandatory provenance and never-a-person constraints.
