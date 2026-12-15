import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveRoutingProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suggestedTechnicianId: {
      displayName: 'SuggestedTechnicianId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ticketId: {
      displayName: 'TicketId';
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
   * Records governor approval of a routing proposal after all HARD policy checks have passed, assigning the ticket to the proposed technician.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly suggestedTechnicianId: ActionParam.PrimitiveType<'string'>;

    readonly ticketId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records governor approval of a routing proposal after all HARD policy checks have passed, assigning the ticket to the proposed technician.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveRoutingProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveRoutingProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records governor approval of a routing proposal after all HARD policy checks have passed, assigning the ticket to the proposed technician.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"string">} suggestedTechnicianId
 * @param {ActionParam.PrimitiveType<"string">} [ticketId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveRoutingProposal extends ActionDefinition<approveRoutingProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveRoutingProposal';
    description: 'Records governor approval of a routing proposal after all HARD policy checks have passed, assigning the ticket to the proposed technician.';
    displayName: 'Approve Routing Proposal';
    modifiedEntities: {
      RoutingProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: approveRoutingProposal.ParamsDefinition;
    rid: 'ri.action.approve-routing-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-routing-proposal';

    signatures: approveRoutingProposal.Signatures;
  };
  apiName: 'approveRoutingProposal';
  type: 'action';
  unsanitizedApiName: 'approve-routing-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveRoutingProposal: approveRoutingProposal = {
  apiName: 'approveRoutingProposal',
  type: 'action',
  unsanitizedApiName: 'approve-routing-proposal',
  osdkMetadata: $osdkMetadata,
};
