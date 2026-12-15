import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateMechanicalHazard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governorDecision: {
      displayName: 'GovernorDecision';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    hazardDescription: {
      displayName: 'HazardDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hazardLevel: {
      displayName: 'HazardLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loggedAt: {
      displayName: 'LoggedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates a safety-critical hazard escalation that requires explicit Mechanical Engineering Governor approval before any remediation action proceeds.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly governorDecision?: ActionParam.PrimitiveType<'string'> | null;

    readonly hazardDescription: ActionParam.PrimitiveType<'string'>;

    readonly hazardLevel: ActionParam.PrimitiveType<'string'>;

    readonly loggedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a safety-critical hazard escalation that requires explicit Mechanical Engineering Governor approval before any remediation action proceeds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateMechanicalHazard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateMechanicalHazard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a safety-critical hazard escalation that requires explicit Mechanical Engineering Governor approval before any remediation action proceeds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproved
 * @param {ActionParam.PrimitiveType<"string">} [governorDecision]
 * @param {ActionParam.PrimitiveType<"string">} hazardDescription
 * @param {ActionParam.PrimitiveType<"string">} hazardLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [loggedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateMechanicalHazard extends ActionDefinition<escalateMechanicalHazard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateMechanicalHazard';
    description: 'Initiates a safety-critical hazard escalation that requires explicit Mechanical Engineering Governor approval before any remediation action proceeds.';
    displayName: 'Escalate Mechanical Hazard';
    modifiedEntities: {
      SafetyLog: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateMechanicalHazard.ParamsDefinition;
    rid: 'ri.action.escalate-mechanical-hazard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-mechanical-hazard';

    signatures: escalateMechanicalHazard.Signatures;
  };
  apiName: 'escalateMechanicalHazard';
  type: 'action';
  unsanitizedApiName: 'escalate-mechanical-hazard';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateMechanicalHazard: escalateMechanicalHazard = {
  apiName: 'escalateMechanicalHazard',
  type: 'action',
  unsanitizedApiName: 'escalate-mechanical-hazard',
  osdkMetadata: $osdkMetadata,
};
