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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3115 under ADR-2608130100 and ADR-0093.",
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

export const objInspectionRecord = defineObject({
  apiName: "InspectionRecord",
  displayName: "Inspection Record",
  pluralDisplayName: "Inspection Records",
  description: "A single mechanical inspection event logged by the inspection robot, capturing measurement data and pass/fail determination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionCode: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    passThreshold: dbl(),
    passStatus: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMechanicalSystem = defineObject({
  apiName: "MechanicalSystem",
  displayName: "Mechanical System",
  pluralDisplayName: "Mechanical Systems",
  description: "A mechanical system or assembly under inspection, representing the physical asset being tested by the inspection robot.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    systemName: str(),
    systemType: str(),
    operationalStatus: str(),
    commissionedAt: ts(),
    lastMaintenanceAt: ts(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyLog = defineObject({
  apiName: "SafetyLog",
  displayName: "Safety Log",
  pluralDisplayName: "Safety Logs",
  description: "A safety-related event or hazard escalation record gated by the Mechanical Engineering Governor, tracking safety-critical observations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardLevel: str(),
    hazardDescription: str(),
    governorApproved: bool(),
    governorDecision: str(),
    loggedAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionLedger = defineObject({
  apiName: "InspectionLedger",
  displayName: "Inspection Ledger",
  pluralDisplayName: "Inspection Ledgers",
  description: "An immutable audit ledger entry recording the chain of custody for inspection actions, ensuring traceability of all robot-proposed operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerSequence: int(),
    actionType: str(),
    proposedBy: str(),
    governorRuling: str(),
    ledgerHash: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSiteDocumentation = defineObject({
  apiName: "SiteDocumentation",
  displayName: "Site Documentation",
  pluralDisplayName: "Site Documentations",
  description: "Site-level documentation package containing inspection summaries, site access records, and compliance evidence for a given mechanical site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteName: str(),
    siteAccessLevel: str(),
    complianceStatus: str(),
    documentationVersion: str(),
    lastUpdatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotActor = defineObject({
  apiName: "RobotActor",
  displayName: "Robot Actor",
  pluralDisplayName: "Robot Actors",
  description: "The robotic inspection unit that proposes mechanical test actions and records measurement data under governor gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    actorRole: str(),
    governorBinding: str(),
    activeSince: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSystemHasInspection = defineLink({
  apiName: "systemHasInspection",
  one: {
    object: objMechanicalSystem,
    metadata: {
      apiName: "inspectionRecords",
      displayName: "inspectionRecords",
      pluralDisplayName: "inspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "systemRecord",
      displayName: "systemRecord",
      pluralDisplayName: "systemRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInspectionHasSafetyLog = defineLink({
  apiName: "inspectionHasSafetyLog",
  one: {
    object: objInspectionRecord,
    metadata: {
      apiName: "safetyLogs",
      displayName: "safetyLogs",
      pluralDisplayName: "safetyLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyLog,
    metadata: {
      apiName: "inspectionRecord",
      displayName: "inspectionRecord",
      pluralDisplayName: "inspectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposedLedgerEntry = defineLink({
  apiName: "actorProposedLedgerEntry",
  one: {
    object: objRobotActor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedger,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSiteContainsSystem = defineLink({
  apiName: "siteContainsSystem",
  one: {
    object: objSiteDocumentation,
    metadata: {
      apiName: "mechanicalSystems",
      displayName: "mechanicalSystems",
      pluralDisplayName: "mechanicalSystems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMechanicalSystem,
    metadata: {
      apiName: "siteDocumentation",
      displayName: "siteDocumentation",
      pluralDisplayName: "siteDocumentation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerCoversInspection = defineLink({
  apiName: "ledgerCoversInspection",
  one: {
    object: objInspectionLedger,
    metadata: {
      apiName: "coveredInspections",
      displayName: "coveredInspections",
      pluralDisplayName: "coveredInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionRecord,
    metadata: {
      apiName: "ledgerEntry",
      displayName: "ledgerEntry",
      pluralDisplayName: "ledgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordMechanicalMeasurement = defineCreateObjectAction({
  objectType: objInspectionRecord,
  apiName: "record-mechanical-measurement",
  displayName: "Record Mechanical Measurement",
  description: "Allows the robot actor to record a new mechanical measurement value against an inspection record, subject to governor approval for safety-critical thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionCode: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateMechanicalHazard = defineCreateObjectAction({
  objectType: objSafetyLog,
  apiName: "escalate-mechanical-hazard",
  displayName: "Escalate Mechanical Hazard",
  description: "Initiates a safety-critical hazard escalation that requires explicit Mechanical Engineering Governor approval before any remediation action proceeds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardLevel: reqStr(),
    hazardDescription: reqStr(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorRuling = defineCreateObjectAction({
  objectType: objSafetyLog,
  apiName: "approve-governor-ruling",
  displayName: "Approve Governor Ruling",
  description: "Records the Mechanical Engineering Governor's approval or denial of a proposed safety action, updating the governor decision field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardLevel: reqStr(),
    hazardDescription: reqStr(),
    governorApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendInspectionLedger = defineCreateObjectAction({
  objectType: objInspectionLedger,
  apiName: "append-inspection-ledger",
  displayName: "Append Inspection Ledger",
  description: "Appends a new immutable entry to the inspection ledger, recording the action chain and cryptographic hash for audit traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerSequence: reqInt(),
    actionType: reqStr(),
    proposedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSiteCompliance = defineCreateObjectAction({
  objectType: objSiteDocumentation,
  apiName: "update-site-compliance",
  displayName: "Update Site Compliance",
  description: "Updates the compliance status of a site documentation package based on the latest inspection results and safety log outcomes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteName: reqStr(),
    siteAccessLevel: reqStr(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRobotActor = defineCreateObjectAction({
  objectType: objRobotActor,
  apiName: "activate-robot-actor",
  displayName: "Activate Robot Actor",
  description: "Activates a robot actor and binds it to the Mechanical Engineering Governor, enabling it to propose inspection and measurement actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    actorRole: reqStr(),
    governorBinding: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
