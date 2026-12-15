import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PromotionDecision } from './PromotionDecision.js';
import type { ResearchInfluenceObservation } from './ResearchInfluenceObservation.js';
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

export namespace ModelUpdateAttestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasServerKey'
    | 'influenceId'
    | 'modelVersion'
    | 'previousVersion'
    | 'signedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationStatus';

  export interface Links {
    readonly decidedAttestation: $SingleLinkAccessor<PromotionDecision>;
    readonly influencedAttestation: $SingleLinkAccessor<ResearchInfluenceObservation>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HasServerKey'
     */
    readonly hasServerKey: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InfluenceId'
     */
    readonly influenceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelVersion'
     */
    readonly modelVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreviousVersion'
     */
    readonly previousVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignedAt'
     */
    readonly signedAt: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ModelUpdateAttestation, ModelUpdateAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModelUpdateAttestation.Props = keyof ModelUpdateAttestation.Props,
  > = $Osdk.Instance<ModelUpdateAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModelUpdateAttestation.Props = keyof ModelUpdateAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ModelUpdateAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ModelUpdateAttestation';
  primaryKeyApiName: 'attestationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ModelUpdateAttestation.ObjectSet;
    props: ModelUpdateAttestation.Props;
    linksType: ModelUpdateAttestation.Links;
    strictProps: ModelUpdateAttestation.StrictProps;
    requiredProps: 'attestationId';
    apiName: 'ModelUpdateAttestation';
    description: 'A cryptographically verifiable attestation that a model update occurred through proper calibration and promotion gates.';
    displayName: 'Model Update Attestation';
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
      decidedAttestation: $ObjectMetadata.Link<PromotionDecision, false>;
      influencedAttestation: $ObjectMetadata.Link<ResearchInfluenceObservation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'attestationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HasServerKey'
       */
      hasServerKey: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InfluenceId'
       */
      influenceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelVersion'
       */
      modelVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreviousVersion'
       */
      previousVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignedAt'
       */
      signedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ModelUpdateAttestation';
    status: 'ACTIVE';
    titleProperty: 'attestationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ModelUpdateAttestation = {
  type: 'object',
  apiName: 'ModelUpdateAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'attestationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ModelUpdateAttestation',
  },
} satisfies ModelUpdateAttestation & { internalDoNotUseMetadata: { rid: string } } as ModelUpdateAttestation;
