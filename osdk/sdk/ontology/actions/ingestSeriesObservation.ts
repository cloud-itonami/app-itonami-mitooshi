import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSeriesObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    forecastId: {
      displayName: 'ForecastId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    informationBoundary: {
      displayName: 'InformationBoundary';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ingestSource: {
      displayName: 'IngestSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observedValue: {
      displayName: 'ObservedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    seriesKey: {
      displayName: 'SeriesKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a new time-series observation with its information boundary timestamp, enforcing that the observation occurs strictly after the forecast boundary.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly informationBoundary: ActionParam.PrimitiveType<'timestamp'>;

    readonly ingestSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly observationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observedValue: ActionParam.PrimitiveType<'double'>;

    readonly seriesKey: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new time-series observation with its information boundary timestamp, enforcing that the observation occurs strictly after the forecast boundary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSeriesObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSeriesObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new time-series observation with its information boundary timestamp, enforcing that the observation occurs strictly after the forecast boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [forecastId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} informationBoundary
 * @param {ActionParam.PrimitiveType<"string">} [ingestSource]
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [observationTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} observedValue
 * @param {ActionParam.PrimitiveType<"string">} seriesKey
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSeriesObservation extends ActionDefinition<ingestSeriesObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSeriesObservation';
    description: 'Record a new time-series observation with its information boundary timestamp, enforcing that the observation occurs strictly after the forecast boundary.';
    displayName: 'Ingest Series Observation';
    modifiedEntities: {
      SeriesObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSeriesObservation.ParamsDefinition;
    rid: 'ri.action.ingest-series-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-series-observation';

    signatures: ingestSeriesObservation.Signatures;
  };
  apiName: 'ingestSeriesObservation';
  type: 'action';
  unsanitizedApiName: 'ingest-series-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSeriesObservation: ingestSeriesObservation = {
  apiName: 'ingestSeriesObservation',
  type: 'action',
  unsanitizedApiName: 'ingest-series-observation',
  osdkMetadata: $osdkMetadata,
};
