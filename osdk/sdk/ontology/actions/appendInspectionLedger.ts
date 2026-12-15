import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendInspectionLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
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
    governorRuling: {
      displayName: 'GovernorRuling';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ledgerHash: {
      displayName: 'LedgerHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ledgerSequence: {
      displayName: 'LedgerSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    proposedBy: {
      displayName: 'ProposedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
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
   * Appends a new immutable entry to the inspection ledger, recording the action chain and cryptographic hash for audit traceability.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorRuling?: ActionParam.PrimitiveType<'string'> | null;

    readonly ledgerHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly ledgerSequence: ActionParam.PrimitiveType<'integer'>;

    readonly proposedBy: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new immutable entry to the inspection ledger, recording the action chain and cryptographic hash for audit traceability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendInspectionLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendInspectionLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new immutable entry to the inspection ledger, recording the action chain and cryptographic hash for audit traceability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorRuling]
 * @param {ActionParam.PrimitiveType<"string">} [ledgerHash]
 * @param {ActionParam.PrimitiveType<"integer">} ledgerSequence
 * @param {ActionParam.PrimitiveType<"string">} proposedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendInspectionLedger extends ActionDefinition<appendInspectionLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendInspectionLedger';
    description: 'Appends a new immutable entry to the inspection ledger, recording the action chain and cryptographic hash for audit traceability.';
    displayName: 'Append Inspection Ledger';
    modifiedEntities: {
      InspectionLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: appendInspectionLedger.ParamsDefinition;
    rid: 'ri.action.append-inspection-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-inspection-ledger';

    signatures: appendInspectionLedger.Signatures;
  };
  apiName: 'appendInspectionLedger';
  type: 'action';
  unsanitizedApiName: 'append-inspection-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendInspectionLedger: appendInspectionLedger = {
  apiName: 'appendInspectionLedger',
  type: 'action',
  unsanitizedApiName: 'append-inspection-ledger',
  osdkMetadata: $osdkMetadata,
};
