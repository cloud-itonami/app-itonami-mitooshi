import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ResearchInfluenceObservation {
  export type PropertyKeys =
    | 'affectedModelVersion'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'influenceId'
    | 'influenceType'
    | 'isAuditOnly'
    | 'observedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sourceProvenance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly influencedAttestations: ModelUpdateAttestation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedModelVersion'
     */
    readonly affectedModelVersion: $PropType['string'] | undefined;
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
     *   display name: 'InfluenceId'
     */
    readonly influenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'InfluenceType'
     */
    readonly influenceType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAuditOnly'
     */
    readonly isAuditOnly: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceProvenance'
     */
    readonly sourceProvenance: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ResearchInfluenceObservation, ResearchInfluenceObservation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchInfluenceObservation.Props = keyof ResearchInfluenceObservation.Props,
  > = $Osdk.Instance<ResearchInfluenceObservation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ResearchInfluenceObservation.Props = keyof ResearchInfluenceObservation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ResearchInfluenceObservation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ResearchInfluenceObservation';
  primaryKeyApiName: 'influenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ResearchInfluenceObservation.ObjectSet;
    props: ResearchInfluenceObservation.Props;
    linksType: ResearchInfluenceObservation.Links;
    strictProps: ResearchInfluenceObservation.StrictProps;
    requiredProps: 'influenceId';
    apiName: 'ResearchInfluenceObservation';
    description: 'An audit-only observation tracking how research findings influence model updates, with mandatory provenance and never-a-person constraints.';
    displayName: 'Research Influence Observation';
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
      influencedAttestations: $ObjectMetadata.Link<ModelUpdateAttestation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'influenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedModelVersion'
       */
      affectedModelVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'InfluenceId'
       */
      influenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InfluenceType'
       */
      influenceType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAuditOnly'
       */
      isAuditOnly: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceProvenance'
       */
      sourceProvenance: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ResearchInfluenceObservation';
    status: 'ACTIVE';
    titleProperty: 'influenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ResearchInfluenceObservation = {
  type: 'object',
  apiName: 'ResearchInfluenceObservation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'influenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ResearchInfluenceObservation',
  },
} satisfies ResearchInfluenceObservation & {
  internalDoNotUseMetadata: { rid: string };
} as ResearchInfluenceObservation;
