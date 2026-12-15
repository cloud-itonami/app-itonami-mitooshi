import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateForecastDistribution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionType: {
      displayName: 'DistributionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    horizonDays: {
      displayName: 'HorizonDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    informationBoundary: {
      displayName: 'InformationBoundary';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    modelVersion: {
      displayName: 'ModelVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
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
   * Produce a new probabilistic distribution forecast from a model version, recording the information boundary and horizon.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly horizonDays: ActionParam.PrimitiveType<'integer'>;

    readonly informationBoundary?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly modelVersion: ActionParam.PrimitiveType<'string'>;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a new probabilistic distribution forecast from a model version, recording the information boundary and horizon.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateForecastDistribution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateForecastDistribution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a new probabilistic distribution forecast from a model version, recording the information boundary and horizon.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} distributionType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} forecastId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} horizonDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [informationBoundary]
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} modelVersion
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateForecastDistribution extends ActionDefinition<generateForecastDistribution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateForecastDistribution';
    description: 'Produce a new probabilistic distribution forecast from a model version, recording the information boundary and horizon.';
    displayName: 'Generate Forecast Distribution';
    modifiedEntities: {
      ForecastDistribution: {
        created: true;
        modified: false;
      };
    };
    parameters: generateForecastDistribution.ParamsDefinition;
    rid: 'ri.action.generate-forecast-distribution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-forecast-distribution';

    signatures: generateForecastDistribution.Signatures;
  };
  apiName: 'generateForecastDistribution';
  type: 'action';
  unsanitizedApiName: 'generate-forecast-distribution';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateForecastDistribution: generateForecastDistribution = {
  apiName: 'generateForecastDistribution',
  type: 'action',
  unsanitizedApiName: 'generate-forecast-distribution',
  osdkMetadata: $osdkMetadata,
};
