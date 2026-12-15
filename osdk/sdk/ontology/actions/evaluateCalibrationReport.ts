import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCalibrationReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baselineScore: {
      displayName: 'BaselineScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    calibrationScore: {
      displayName: 'CalibrationScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scoringRule: {
      displayName: 'ScoringRule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    skillScore: {
      displayName: 'SkillScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Score a forecast distribution against observed series data using proper scoring rules, computing calibration and skill metrics.
   */
  export interface Params {
    readonly baselineScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly calibrationScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly scoringRule: ActionParam.PrimitiveType<'string'>;

    readonly skillScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Score a forecast distribution against observed series data using proper scoring rules, computing calibration and skill metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCalibrationReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCalibrationReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Score a forecast distribution against observed series data using proper scoring rules, computing calibration and skill metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [baselineScore]
 * @param {ActionParam.PrimitiveType<"double">} calibrationScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} forecastId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} scoringRule
 * @param {ActionParam.PrimitiveType<"double">} [skillScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCalibrationReport extends ActionDefinition<evaluateCalibrationReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCalibrationReport';
    description: 'Score a forecast distribution against observed series data using proper scoring rules, computing calibration and skill metrics.';
    displayName: 'Evaluate Calibration Report';
    modifiedEntities: {
      CalibrationReport: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCalibrationReport.ParamsDefinition;
    rid: 'ri.action.evaluate-calibration-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-calibration-report';

    signatures: evaluateCalibrationReport.Signatures;
  };
  apiName: 'evaluateCalibrationReport';
  type: 'action';
  unsanitizedApiName: 'evaluate-calibration-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCalibrationReport: evaluateCalibrationReport = {
  apiName: 'evaluateCalibrationReport',
  type: 'action',
  unsanitizedApiName: 'evaluate-calibration-report',
  osdkMetadata: $osdkMetadata,
};
