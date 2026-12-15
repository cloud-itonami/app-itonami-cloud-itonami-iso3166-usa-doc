import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyExportItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    classificationDate: {
      displayName: 'ClassificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    classificationId: {
      displayName: 'ClassificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    commodityDescription: {
      displayName: 'CommodityDescription';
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
    eccnCode: {
      displayName: 'EccnCode';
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
    licenseExceptionCode: {
      displayName: 'LicenseExceptionCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresLicense: {
      displayName: 'RequiresLicense';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: true;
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
   * Create or update a BIS EAR classification record for a commodity or technology.
   */
  export interface Params {
    readonly anchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly classificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly classificationId: ActionParam.PrimitiveType<'string'>;

    readonly commodityDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly eccnCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly licenseExceptionCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresLicense?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly serviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a BIS EAR classification record for a commodity or technology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyExportItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyExportItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a BIS EAR classification record for a commodity or technology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [anchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} classificationDate
 * @param {ActionParam.PrimitiveType<"string">} classificationId
 * @param {ActionParam.PrimitiveType<"string">} commodityDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} eccnCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [licenseExceptionCode]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresLicense]
 * @param {ActionParam.PrimitiveType<"string">} [serviceId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyExportItem extends ActionDefinition<classifyExportItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyExportItem';
    description: 'Create or update a BIS EAR classification record for a commodity or technology.';
    displayName: 'Classify Export Item';
    modifiedEntities: {
      ExportClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyExportItem.ParamsDefinition;
    rid: 'ri.action.classify-export-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-export-item';

    signatures: classifyExportItem.Signatures;
  };
  apiName: 'classifyExportItem';
  type: 'action';
  unsanitizedApiName: 'classify-export-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyExportItem: classifyExportItem = {
  apiName: 'classifyExportItem',
  type: 'action',
  unsanitizedApiName: 'classify-export-item',
  osdkMetadata: $osdkMetadata,
};
