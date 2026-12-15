import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestModelUpdate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationId: {
      displayName: 'AttestationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasServerKey: {
      displayName: 'HasServerKey';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    influenceId: {
      displayName: 'InfluenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    modelVersion: {
      displayName: 'ModelVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    previousVersion: {
      displayName: 'PreviousVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signedAt: {
      displayName: 'SignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Create a verifiable attestation that a model update passed calibration and promotion gates, with no server-held signing key.
   */
  export interface Params {
    readonly attestationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasServerKey?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly influenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly modelVersion: ActionParam.PrimitiveType<'string'>;

    readonly previousVersion: ActionParam.PrimitiveType<'string'>;

    readonly signedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a verifiable attestation that a model update passed calibration and promotion gates, with no server-held signing key.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestModelUpdate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestModelUpdate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a verifiable attestation that a model update passed calibration and promotion gates, with no server-held signing key.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attestationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasServerKey]
 * @param {ActionParam.PrimitiveType<"string">} [influenceId]
 * @param {ActionParam.PrimitiveType<"string">} modelVersion
 * @param {ActionParam.PrimitiveType<"string">} previousVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} signedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface attestModelUpdate extends ActionDefinition<attestModelUpdate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestModelUpdate';
    description: 'Create a verifiable attestation that a model update passed calibration and promotion gates, with no server-held signing key.';
    displayName: 'Attest Model Update';
    modifiedEntities: {
      ModelUpdateAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestModelUpdate.ParamsDefinition;
    rid: 'ri.action.attest-model-update';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-model-update';

    signatures: attestModelUpdate.Signatures;
  };
  apiName: 'attestModelUpdate';
  type: 'action';
  unsanitizedApiName: 'attest-model-update';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestModelUpdate: attestModelUpdate = {
  apiName: 'attestModelUpdate',
  type: 'action',
  unsanitizedApiName: 'attest-model-update',
  osdkMetadata: $osdkMetadata,
};
