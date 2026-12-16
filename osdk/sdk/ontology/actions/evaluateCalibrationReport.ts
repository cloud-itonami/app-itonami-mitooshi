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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passesGate: {
      displayName: 'PassesGate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scoreValue: {
      displayName: 'ScoreValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scoringRule: {
      displayName: 'ScoringRule';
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
   * Scores a forecast distribution against realized observations using proper scoring rules and applies the calibration gate.
   */
  export interface Params {
    readonly baselineScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly forecastId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly passesGate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scoreValue: ActionParam.PrimitiveType<'double'>;

    readonly scoringRule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scores a forecast distribution against realized observations using proper scoring rules and applies the calibration gate.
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
 * Scores a forecast distribution against realized observations using proper scoring rules and applies the calibration gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [baselineScore]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} forecastId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [passesGate]
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} scoreValue
 * @param {ActionParam.PrimitiveType<"string">} scoringRule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCalibrationReport extends ActionDefinition<evaluateCalibrationReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCalibrationReport';
    description: 'Scores a forecast distribution against realized observations using proper scoring rules and applies the calibration gate.';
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
