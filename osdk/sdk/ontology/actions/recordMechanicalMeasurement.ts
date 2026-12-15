import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMechanicalMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    inspectionCode: {
      displayName: 'InspectionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    passStatus: {
      displayName: 'PassStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passThreshold: {
      displayName: 'PassThreshold';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Allows the robot actor to record a new mechanical measurement value against an inspection record, subject to governor approval for safety-critical thresholds.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionCode: ActionParam.PrimitiveType<'string'>;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly passStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Allows the robot actor to record a new mechanical measurement value against an inspection record, subject to governor approval for safety-critical thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMechanicalMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMechanicalMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Allows the robot actor to record a new mechanical measurement value against an inspection record, subject to governor approval for safety-critical thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inspectionCode
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"boolean">} [passStatus]
 * @param {ActionParam.PrimitiveType<"double">} [passThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMechanicalMeasurement extends ActionDefinition<recordMechanicalMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMechanicalMeasurement';
    description: 'Allows the robot actor to record a new mechanical measurement value against an inspection record, subject to governor approval for safety-critical thresholds.';
    displayName: 'Record Mechanical Measurement';
    modifiedEntities: {
      InspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMechanicalMeasurement.ParamsDefinition;
    rid: 'ri.action.record-mechanical-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-mechanical-measurement';

    signatures: recordMechanicalMeasurement.Signatures;
  };
  apiName: 'recordMechanicalMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-mechanical-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMechanicalMeasurement: recordMechanicalMeasurement = {
  apiName: 'recordMechanicalMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-mechanical-measurement',
  osdkMetadata: $osdkMetadata,
};
