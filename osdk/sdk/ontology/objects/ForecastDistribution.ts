import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeriesObservation } from './SeriesObservation.js';
import type { CalibrationReport } from './CalibrationReport.js';
import type { ModelUpdateAttestation } from './ModelUpdateAttestation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ForecastDistribution {
  export type PropertyKeys =
    | 'attestationId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'distributionType'
    | 'egressPermitted'
    | 'executionMode'
    | 'forecastId'
    | 'generatedAt'
    | 'governanceStatus'
    | 'horizonTimestamp'
    | 'modelVersion'
    | 'ontologyVerificationState'
    | 'reportId'
    | 'repositoryAnchorId'
    | 'targetSeriesKey'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly attestations: $SingleLinkAccessor<ModelUpdateAttestation>;
    readonly calibrationReports: $SingleLinkAccessor<CalibrationReport>;
    readonly targetObservations: SeriesObservation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DistributionType'
     */
    readonly distributionType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ForecastId'
     */
    readonly forecastId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HorizonTimestamp'
     */
    readonly horizonTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelVersion'
     */
    readonly modelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetSeriesKey'
     */
    readonly targetSeriesKey: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ForecastDistribution, ForecastDistribution.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForecastDistribution.Props = keyof ForecastDistribution.Props,
  > = $Osdk.Instance<ForecastDistribution, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ForecastDistribution.Props = keyof ForecastDistribution.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ForecastDistribution extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ForecastDistribution';
  primaryKeyApiName: 'forecastId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ForecastDistribution.ObjectSet;
    props: ForecastDistribution.Props;
    linksType: ForecastDistribution.Links;
    strictProps: ForecastDistribution.StrictProps;
    requiredProps: 'forecastId';
    apiName: 'ForecastDistribution';
    description: 'A probabilistic forecast represented as a distribution rather than a point estimate, used for resilience analysis.';
    displayName: 'Forecast Distribution';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      attestations: $ObjectMetadata.Link<ModelUpdateAttestation, false>;
      calibrationReports: $ObjectMetadata.Link<CalibrationReport, false>;
      targetObservations: $ObjectMetadata.Link<SeriesObservation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'forecastId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DistributionType'
       */
      distributionType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ForecastId'
       */
      forecastId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HorizonTimestamp'
       */
      horizonTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelVersion'
       */
      modelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetSeriesKey'
       */
      targetSeriesKey: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ForecastDistribution';
    status: 'ACTIVE';
    titleProperty: 'forecastId';
    type: 'object';
    visibility: undefined;
  };
}

export const ForecastDistribution = {
  type: 'object',
  apiName: 'ForecastDistribution',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'forecastId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ForecastDistribution',
  },
} satisfies ForecastDistribution & { internalDoNotUseMetadata: { rid: string } } as ForecastDistribution;
