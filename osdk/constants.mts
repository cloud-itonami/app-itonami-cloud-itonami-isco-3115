export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3115" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mechanicalinspectionisco3115" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3115" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mechanical Engineering Technician Inspection Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for mechanical field testing, inspection logging, and site documentation performed by a robotic inspection unit under ISCO-08 code 3115." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mechanical-inspection-isco-3115-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InspectionRecord": "entityId",
  "MechanicalSystem": "entityId",
  "SafetyLog": "entityId",
  "InspectionLedger": "entityId",
  "SiteDocumentation": "entityId",
  "RobotActor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-mechanical-measurement": {
    "objectType": "InspectionRecord",
    "primaryKey": "entityId"
  },
  "escalate-mechanical-hazard": {
    "objectType": "SafetyLog",
    "primaryKey": "entityId"
  },
  "approve-governor-ruling": {
    "objectType": "SafetyLog",
    "primaryKey": "entityId"
  },
  "append-inspection-ledger": {
    "objectType": "InspectionLedger",
    "primaryKey": "entityId"
  },
  "update-site-compliance": {
    "objectType": "SiteDocumentation",
    "primaryKey": "entityId"
  },
  "activate-robot-actor": {
    "objectType": "RobotActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
