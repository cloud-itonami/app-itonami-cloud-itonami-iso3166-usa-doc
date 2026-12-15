import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runCitationVerification {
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
    failedCount: {
      displayName: 'FailedCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passedCount: {
      displayName: 'PassedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    toolScript: {
      displayName: 'ToolScript';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAnchors: {
      displayName: 'TotalAnchors';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Execute a full citation verification run across all regulatory anchors using the verify_citations tool.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failedCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passedCount: ActionParam.PrimitiveType<'integer'>;

    readonly toolScript?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAnchors: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute a full citation verification run across all regulatory anchors using the verify_citations tool.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runCitationVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runCitationVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute a full citation verification run across all regulatory anchors using the verify_citations tool.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [failedCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} passedCount
 * @param {ActionParam.PrimitiveType<"string">} [toolScript]
 * @param {ActionParam.PrimitiveType<"integer">} totalAnchors
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface runCitationVerification extends ActionDefinition<runCitationVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runCitationVerification';
    description: 'Execute a full citation verification run across all regulatory anchors using the verify_citations tool.';
    displayName: 'Run Citation Verification';
    modifiedEntities: {
      CitationVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: runCitationVerification.ParamsDefinition;
    rid: 'ri.action.run-citation-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-citation-verification';

    signatures: runCitationVerification.Signatures;
  };
  apiName: 'runCitationVerification';
  type: 'action';
  unsanitizedApiName: 'run-citation-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runCitationVerification: runCitationVerification = {
  apiName: 'runCitationVerification',
  type: 'action',
  unsanitizedApiName: 'run-citation-verification',
  osdkMetadata: $osdkMetadata,
};
