import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SupportTicket } from './SupportTicket.js';
import type { Technician } from './Technician.js';
import type { GovernorPolicyCheck } from './GovernorPolicyCheck.js';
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

export namespace RoutingProposal {
  export type PropertyKeys =
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'governorVerdict'
    | 'proposalId'
    | 'rationale'
    | 'suggestedTechnicianId'
    | 'ticketId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly policyChecks: GovernorPolicyCheck.ObjectSet;
    readonly technician: Technician.ObjectSet;
    readonly ticket: $SingleLinkAccessor<SupportTicket>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'GovernorVerdict'
     */
    readonly governorVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Rationale'
     */
    readonly rationale: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuggestedTechnicianId'
     */
    readonly suggestedTechnicianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketId'
     */
    readonly ticketId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RoutingProposal, RoutingProposal.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoutingProposal.Props = keyof RoutingProposal.Props,
  > = $Osdk.Instance<RoutingProposal, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoutingProposal.Props = keyof RoutingProposal.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RoutingProposal extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RoutingProposal';
  primaryKeyApiName: 'proposalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RoutingProposal.ObjectSet;
    props: RoutingProposal.Props;
    linksType: RoutingProposal.Links;
    strictProps: RoutingProposal.StrictProps;
    requiredProps: 'proposalId';
    apiName: 'RoutingProposal';
    description: 'A draft routing recommendation produced by the TicketRouter-LLM, always subject to independent governor validation before execution.';
    displayName: 'Routing Proposal';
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
      policyChecks: $ObjectMetadata.Link<GovernorPolicyCheck, true>;
      technician: $ObjectMetadata.Link<Technician, true>;
      ticket: $ObjectMetadata.Link<SupportTicket, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'proposalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernorVerdict'
       */
      governorVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Rationale'
       */
      rationale: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuggestedTechnicianId'
       */
      suggestedTechnicianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketId'
       */
      ticketId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RoutingProposal';
    status: 'ACTIVE';
    titleProperty: 'proposalId';
    type: 'object';
    visibility: undefined;
  };
}

export const RoutingProposal = {
  type: 'object',
  apiName: 'RoutingProposal',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'proposalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RoutingProposal',
  },
} satisfies RoutingProposal & { internalDoNotUseMetadata: { rid: string } } as RoutingProposal;
