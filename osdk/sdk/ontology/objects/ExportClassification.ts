import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
import type { LicenseScreening } from './LicenseScreening.js';
import type { ComplianceService } from './ComplianceService.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ExportClassification {
  export type PropertyKeys =
    | 'anchorId'
    | 'classificationDate'
    | 'classificationId'
    | 'commodityDescription'
    | 'createdAt'
    | 'eccnCode'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'licenseExceptionCode'
    | 'requiresLicense'
    | 'serviceId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anchorRecords: $SingleLinkAccessor<RegulatoryAnchor>;
    readonly screeningRecords: LicenseScreening.ObjectSet;
    readonly serviceRecord: $SingleLinkAccessor<ComplianceService>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationDate'
     */
    readonly classificationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationId'
     */
    readonly classificationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CommodityDescription'
     */
    readonly commodityDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EccnCode'
     */
    readonly eccnCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseExceptionCode'
     */
    readonly licenseExceptionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresLicense'
     */
    readonly requiresLicense: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceId'
     */
    readonly serviceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ExportClassification, ExportClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportClassification.Props = keyof ExportClassification.Props,
  > = $Osdk.Instance<ExportClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExportClassification.Props = keyof ExportClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExportClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExportClassification';
  primaryKeyApiName: 'classificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExportClassification.ObjectSet;
    props: ExportClassification.Props;
    linksType: ExportClassification.Links;
    strictProps: ExportClassification.StrictProps;
    requiredProps: 'classificationId';
    apiName: 'ExportClassification';
    description: 'BIS EAR classification record for a commodity or technology under 15 CFR chapter VII subchapter C.';
    displayName: 'Export Classification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      anchorRecords: $ObjectMetadata.Link<RegulatoryAnchor, false>;
      screeningRecords: $ObjectMetadata.Link<LicenseScreening, true>;
      serviceRecord: $ObjectMetadata.Link<ComplianceService, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'classificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationDate'
       */
      classificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationId'
       */
      classificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CommodityDescription'
       */
      commodityDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EccnCode'
       */
      eccnCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseExceptionCode'
       */
      licenseExceptionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresLicense'
       */
      requiresLicense: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceId'
       */
      serviceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ExportClassification';
    status: 'ACTIVE';
    titleProperty: 'classificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExportClassification = {
  type: 'object',
  apiName: 'ExportClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'classificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExportClassification',
  },
} satisfies ExportClassification & { internalDoNotUseMetadata: { rid: string } } as ExportClassification;
