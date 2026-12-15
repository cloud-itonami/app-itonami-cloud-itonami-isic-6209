export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6209" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-620-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiisic6209ticketrouting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6209" as const;
export const ONTOLOGY_DISPLAY_NAME = "Governed IT Managed-Services Ticket Routing" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 6209 IT managed-services ticket routing with least-privilege access control, incident-response certification gating, and governed rollout phases." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-isic-6209-ticket-routing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupportTicket": "ticketId",
  "Technician": "technicianId",
  "RoutingProposal": "proposalId",
  "GovernorPolicyCheck": "checkId",
  "RolloutPhase": "phaseId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "route-ticket": {
    "objectType": "SupportTicket",
    "primaryKey": "ticketId"
  },
  "approve-routing-proposal": {
    "objectType": "RoutingProposal",
    "primaryKey": "proposalId"
  },
  "reject-routing-proposal": {
    "objectType": "RoutingProposal",
    "primaryKey": "proposalId"
  },
  "advance-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "phaseId"
  },
  "request-dispute": {
    "objectType": "SupportTicket",
    "primaryKey": "ticketId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
