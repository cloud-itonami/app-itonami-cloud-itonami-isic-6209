import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6209 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSupportTicket = defineObject({
  apiName: "SupportTicket",
  displayName: "Support Ticket",
  pluralDisplayName: "Support Tickets",
  description: "An incoming incident or service request from a business entity, normalized by the TicketRouter-LLM and subject to governor policy checks before routing.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    title: str(),
    description: str(),
    urgencyLevel: str(),
    isSecurityIncident: bool(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnician = defineObject({
  apiName: "Technician",
  displayName: "Technician",
  pluralDisplayName: "Technicians",
  description: "A contracted technician in the managed-services pool, qualified by access-tier clearance and incident-response certification.",
  primaryKeyPropertyApiName: "technicianId",
  titlePropertyApiName: "technicianId",
  implementsInterfaces: interfaceMapping,
  properties: {
    technicianId: str(),
    displayName: str(),
    accessTier: str(),
    hasIncidentResponseCertification: bool(),
    certificationExpiry: ts(),
    activeTicketCount: int(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutingProposal = defineObject({
  apiName: "RoutingProposal",
  displayName: "Routing Proposal",
  pluralDisplayName: "Routing Proposals",
  description: "A draft routing recommendation produced by the TicketRouter-LLM, always subject to independent governor validation before execution.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    suggestedTechnicianId: str(),
    confidenceScore: dbl(),
    rationale: str(),
    governorVerdict: str(),
    generatedAt: ts(),
    ticketId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicyCheck = defineObject({
  apiName: "GovernorPolicyCheck",
  displayName: "Governor Policy Check",
  pluralDisplayName: "Governor Policy Checks",
  description: "An individual policy evaluation performed by the TicketGovernor, covering RBAC, access-tier clearance, certification requirements, and SLA urgency rules.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkType: str(),
    isHardCheck: bool(),
    passed: bool(),
    failureReason: str(),
    evaluatedAt: ts(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "A phase in the 0-to-3 progressive rollout gate controlling which operations are permitted in production.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseNumber: int(),
    phaseName: str(),
    isActive: bool(),
    allowedOperations: str(),
    activatedAt: ts(),
    checkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the audit ledger capturing every governed operation, policy check, and routing decision.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    operationType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTicketHasRoutingProposal = defineLink({
  apiName: "ticketHasRoutingProposal",
  one: {
    object: objSupportTicket,
    metadata: {
      apiName: "routingProposals",
      displayName: "routingProposals",
      pluralDisplayName: "routingProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoutingProposal,
    metadata: {
      apiName: "ticket",
      displayName: "ticket",
      pluralDisplayName: "ticket",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ticketId",
});

export const linkRoutingProposalTargetsTechnician = defineLink({
  apiName: "routingProposalTargetsTechnician",
  one: {
    object: objRoutingProposal,
    metadata: {
      apiName: "technician",
      displayName: "technician",
      pluralDisplayName: "technician",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "routingProposals",
      displayName: "routingProposals",
      pluralDisplayName: "routingProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkRoutingProposalUndergoesPolicyChecks = defineLink({
  apiName: "routingProposalUndergoesPolicyChecks",
  one: {
    object: objRoutingProposal,
    metadata: {
      apiName: "policyChecks",
      displayName: "policyChecks",
      pluralDisplayName: "policyChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPolicyCheck,
    metadata: {
      apiName: "routingProposal",
      displayName: "routingProposal",
      pluralDisplayName: "routingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkGovernorPolicyCheckValidatesRolloutPhase = defineLink({
  apiName: "governorPolicyCheckValidatesRolloutPhase",
  one: {
    object: objGovernorPolicyCheck,
    metadata: {
      apiName: "rolloutPhase",
      displayName: "rolloutPhase",
      pluralDisplayName: "rolloutPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "policyChecks",
      displayName: "policyChecks",
      pluralDisplayName: "policyChecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkId",
});

export const linkAuditLedgerEntryRecordsOperation = defineLink({
  apiName: "auditLedgerEntryRecordsOperation",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ticket",
      displayName: "ticket",
      pluralDisplayName: "ticket",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportTicket,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRouteTicket = defineCreateObjectAction({
  objectType: objSupportTicket,
  apiName: "route-ticket",
  displayName: "Route Ticket",
  description: "Initiates the governed routing workflow for a support ticket, producing a routing proposal that must pass all governor policy checks before assignment.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    urgencyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRoutingProposal = defineCreateObjectAction({
  objectType: objRoutingProposal,
  apiName: "approve-routing-proposal",
  displayName: "Approve Routing Proposal",
  description: "Records governor approval of a routing proposal after all HARD policy checks have passed, assigning the ticket to the proposed technician.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    suggestedTechnicianId: reqStr(),
    confidenceScore: reqDbl(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectRoutingProposal = defineCreateObjectAction({
  objectType: objRoutingProposal,
  apiName: "reject-routing-proposal",
  displayName: "Reject Routing Proposal",
  description: "Records governor rejection of a routing proposal when one or more HARD policy checks fail, with mandatory audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    suggestedTechnicianId: reqStr(),
    confidenceScore: reqDbl(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "advance-rollout-phase",
  displayName: "Advance Rollout Phase",
  description: "Progresses the system from one rollout phase to the next (0→1→2→3), expanding the set of permitted governed operations.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseNumber: reqInt(),
    phaseName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestDispute = defineCreateObjectAction({
  objectType: objSupportTicket,
  apiName: "request-dispute",
  displayName: "Request Dispute",
  description: "Opens a formal dispute on a routed ticket, triggering re-evaluation of governor policy checks and potential re-routing.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    title: reqStr(),
    description: reqStr(),
    urgencyLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
