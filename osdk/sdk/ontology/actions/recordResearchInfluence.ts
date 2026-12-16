import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordResearchInfluence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedModelVersion: {
      displayName: 'AffectedModelVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    influenceId: {
      displayName: 'InfluenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    influenceType: {
      displayName: 'InfluenceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuditOnly: {
      displayName: 'IsAuditOnly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceProvenance: {
      displayName: 'SourceProvenance';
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
   * Captures an audit-only observation of how research provenance influenced a model update, enforcing never-a-person constraints.
   */
  export interface Params {
    readonly affectedModelVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly influenceId: ActionParam.PrimitiveType<'string'>;

    readonly influenceType: ActionParam.PrimitiveType<'string'>;

    readonly isAuditOnly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceProvenance: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Captures an audit-only observation of how research provenance influenced a model update, enforcing never-a-person constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordResearchInfluence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordResearchInfluence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Captures an audit-only observation of how research provenance influenced a model update, enforcing never-a-person constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedModelVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} influenceId
 * @param {ActionParam.PrimitiveType<"string">} influenceType
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuditOnly]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceProvenance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordResearchInfluence extends ActionDefinition<recordResearchInfluence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordResearchInfluence';
    description: 'Captures an audit-only observation of how research provenance influenced a model update, enforcing never-a-person constraints.';
    displayName: 'Record Research Influence';
    modifiedEntities: {
      ResearchInfluenceObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordResearchInfluence.ParamsDefinition;
    rid: 'ri.action.record-research-influence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-research-influence';

    signatures: recordResearchInfluence.Signatures;
  };
  apiName: 'recordResearchInfluence';
  type: 'action';
  unsanitizedApiName: 'record-research-influence';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordResearchInfluence: recordResearchInfluence = {
  apiName: 'recordResearchInfluence',
  type: 'action',
  unsanitizedApiName: 'record-research-influence',
  osdkMetadata: $osdkMetadata,
};
