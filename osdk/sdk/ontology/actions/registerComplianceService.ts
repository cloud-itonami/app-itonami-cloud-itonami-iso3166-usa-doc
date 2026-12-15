import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerComplianceService {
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
    iso3166Leaf: {
      displayName: 'Iso3166Leaf';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceName: {
      displayName: 'ServiceName';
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
   * Register a new independent operator compliance service under the ISO 3166 USA-DOC leaf.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Leaf: ActionParam.PrimitiveType<'string'>;

    readonly licenseType?: ActionParam.PrimitiveType<'string'> | null;

    readonly maturityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId: ActionParam.PrimitiveType<'string'>;

    readonly serviceId: ActionParam.PrimitiveType<'string'>;

    readonly serviceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new independent operator compliance service under the ISO 3166 USA-DOC leaf.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerComplianceService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerComplianceService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new independent operator compliance service under the ISO 3166 USA-DOC leaf.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Leaf
 * @param {ActionParam.PrimitiveType<"string">} [licenseType]
 * @param {ActionParam.PrimitiveType<"string">} [maturityLevel]
 * @param {ActionParam.PrimitiveType<"string">} operatorId
 * @param {ActionParam.PrimitiveType<"string">} serviceId
 * @param {ActionParam.PrimitiveType<"string">} serviceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerComplianceService extends ActionDefinition<registerComplianceService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerComplianceService';
    description: 'Register a new independent operator compliance service under the ISO 3166 USA-DOC leaf.';
    displayName: 'Register Compliance Service';
    modifiedEntities: {
      ComplianceService: {
        created: true;
        modified: false;
      };
    };
    parameters: registerComplianceService.ParamsDefinition;
    rid: 'ri.action.register-compliance-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-compliance-service';

    signatures: registerComplianceService.Signatures;
  };
  apiName: 'registerComplianceService';
  type: 'action';
  unsanitizedApiName: 'register-compliance-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerComplianceService: registerComplianceService = {
  apiName: 'registerComplianceService',
  type: 'action',
  unsanitizedApiName: 'register-compliance-service',
  osdkMetadata: $osdkMetadata,
};
