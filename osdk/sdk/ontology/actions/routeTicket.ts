import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeTicket {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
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
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isSecurityIncident: {
      displayName: 'IsSecurityIncident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ticketId: {
      displayName: 'TicketId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates the governed routing workflow for a support ticket, producing a routing proposal that must pass all governor policy checks before assignment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSecurityIncident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ticketId: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates the governed routing workflow for a support ticket, producing a routing proposal that must pass all governor policy checks before assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeTicket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeTicket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates the governed routing workflow for a support ticket, producing a routing proposal that must pass all governor policy checks before assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSecurityIncident]
 * @param {ActionParam.PrimitiveType<"string">} ticketId
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeTicket extends ActionDefinition<routeTicket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeTicket';
    description: 'Initiates the governed routing workflow for a support ticket, producing a routing proposal that must pass all governor policy checks before assignment.';
    displayName: 'Route Ticket';
    modifiedEntities: {
      SupportTicket: {
        created: true;
        modified: false;
      };
    };
    parameters: routeTicket.ParamsDefinition;
    rid: 'ri.action.route-ticket';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-ticket';

    signatures: routeTicket.Signatures;
  };
  apiName: 'routeTicket';
  type: 'action';
  unsanitizedApiName: 'route-ticket';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeTicket: routeTicket = {
  apiName: 'routeTicket',
  type: 'action',
  unsanitizedApiName: 'route-ticket',
  osdkMetadata: $osdkMetadata,
};
