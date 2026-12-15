import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenExportLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationId: {
      displayName: 'ClassificationId';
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
    destinationCountry: {
      displayName: 'DestinationCountry';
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
    escalatedToCounsel: {
      displayName: 'EscalatedToCounsel';
      multiplicity: false;
      nullable: true;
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
    reviewerRole: {
      displayName: 'ReviewerRole';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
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
   * Initiate or record an export-license screening determination for a transaction.
   */
  export interface Params {
    readonly classificationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCountry: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly escalatedToCounsel?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reviewerRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate or record an export-license screening determination for a transaction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenExportLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenExportLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate or record an export-license screening determination for a transaction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [classificationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCountry
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [escalatedToCounsel]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reviewerRole]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenExportLicense extends ActionDefinition<screenExportLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenExportLicense';
    description: 'Initiate or record an export-license screening determination for a transaction.';
    displayName: 'Screen Export License';
    modifiedEntities: {
      LicenseScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: screenExportLicense.ParamsDefinition;
    rid: 'ri.action.screen-export-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-export-license';

    signatures: screenExportLicense.Signatures;
  };
  apiName: 'screenExportLicense';
  type: 'action';
  unsanitizedApiName: 'screen-export-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenExportLicense: screenExportLicense = {
  apiName: 'screenExportLicense',
  type: 'action',
  unsanitizedApiName: 'screen-export-license',
  osdkMetadata: $osdkMetadata,
};
