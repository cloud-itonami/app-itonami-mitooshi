import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SeriesObservation } from './SeriesObservation.js';
import type { CalibrationReport } from './CalibrationReport.js';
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
    | 'createdAt'
    | 'distributionType'
    | 'egressPermitted'
    | 'executionMode'
    | 'forecastId'
    | 'governanceStatus'
    | 'horizonDays'
    | 'informationBoundary'
    | 'isPublished'
    | 'modelVersion'
    | 'observationId'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedForecast: $SingleLinkAccessor<CalibrationReport>;
    readonly evaluatingForecasts: SeriesObservation.ObjectSet;
    readonly fedForecast: $SingleLinkAccessor<SeriesObservation>;
  }

  export interface Props {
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HorizonDays'
     */
    readonly horizonDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InformationBoundary'
     */
    readonly informationBoundary: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelVersion'
     */
    readonly modelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservationId'
     */
    readonly observationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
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
    description: 'A probabilistic distribution forecast produced by a model, never asserted as a point estimate.';
    displayName: 'Forecast Distribution';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      evaluatedForecast: $ObjectMetadata.Link<CalibrationReport, false>;
      evaluatingForecasts: $ObjectMetadata.Link<SeriesObservation, true>;
      fedForecast: $ObjectMetadata.Link<SeriesObservation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'forecastId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HorizonDays'
       */
      horizonDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InformationBoundary'
       */
      informationBoundary: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelVersion'
       */
      modelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservationId'
       */
      observationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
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
