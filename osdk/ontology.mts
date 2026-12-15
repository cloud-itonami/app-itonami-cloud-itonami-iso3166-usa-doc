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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-doc under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryAnchor = defineObject({
  apiName: "RegulatoryAnchor",
  displayName: "Regulatory Anchor",
  pluralDisplayName: "Regulatory Anchors",
  description: "A verified citation anchor from the CFR catalog (15, 22, 48 CFR titles) with byte-exact eCFR heading text.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    cfrTitle: str(),
    chapter: str(),
    subchapter: str(),
    sectionLabel: str(),
    byteExactQuote: str(),
    verifiedAt: ts(),
    verificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExportClassification = defineObject({
  apiName: "ExportClassification",
  displayName: "Export Classification",
  pluralDisplayName: "Export Classifications",
  description: "BIS EAR classification record for a commodity or technology under 15 CFR chapter VII subchapter C.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    eccnCode: str(),
    commodityDescription: str(),
    classificationDate: ts(),
    requiresLicense: bool(),
    licenseExceptionCode: str(),
    anchorId: str(),
    serviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicenseScreening = defineObject({
  apiName: "LicenseScreening",
  displayName: "License Screening",
  pluralDisplayName: "License Screenings",
  description: "Export-license screening event or determination for a specific transaction or shipment.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    screeningDate: ts(),
    destinationCountry: str(),
    screeningResult: str(),
    reviewerRole: str(),
    escalatedToCounsel: bool(),
    classificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceService = defineObject({
  apiName: "ComplianceService",
  displayName: "Compliance Service",
  pluralDisplayName: "Compliance Services",
  description: "An independent operator business offering Commerce/BIS export-control compliance navigation services.",
  primaryKeyPropertyApiName: "serviceId",
  titlePropertyApiName: "serviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceId: str(),
    serviceName: str(),
    operatorId: str(),
    iso3166Leaf: str(),
    licenseType: str(),
    maturityLevel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceArtifact = defineObject({
  apiName: "GovernanceArtifact",
  displayName: "Governance Artifact",
  pluralDisplayName: "Governance Artifacts",
  description: "Governance document or policy artifact associated with the compliance service blueprint.",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "artifactId",
  implementsInterfaces: interfaceMapping,
  properties: {
    artifactId: str(),
    artifactType: str(),
    filePath: str(),
    lastModified: ts(),
    isPublic: bool(),
    serviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationVerification = defineObject({
  apiName: "CitationVerification",
  displayName: "Citation Verification",
  pluralDisplayName: "Citation Verifications",
  description: "Verification run or check against the official eCFR versioner API for regulatory anchors.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    verifiedAt: ts(),
    totalAnchors: int(),
    passedCount: int(),
    failedCount: int(),
    toolScript: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAnchorBelongsToClassification = defineLink({
  apiName: "anchorBelongsToClassification",
  one: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "classificationRecords",
      displayName: "classificationRecords",
      pluralDisplayName: "classificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportClassification,
    metadata: {
      apiName: "anchorRecords",
      displayName: "anchorRecords",
      pluralDisplayName: "anchorRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "anchorId",
});

export const linkClassificationTriggersScreening = defineLink({
  apiName: "classificationTriggersScreening",
  one: {
    object: objExportClassification,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicenseScreening,
    metadata: {
      apiName: "classificationRecord",
      displayName: "classificationRecord",
      pluralDisplayName: "classificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "classificationId",
});

export const linkServiceGovernsClassification = defineLink({
  apiName: "serviceGovernsClassification",
  one: {
    object: objComplianceService,
    metadata: {
      apiName: "classificationRecords",
      displayName: "classificationRecords",
      pluralDisplayName: "classificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExportClassification,
    metadata: {
      apiName: "serviceRecord",
      displayName: "serviceRecord",
      pluralDisplayName: "serviceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceId",
});

export const linkServiceMaintainsGovernance = defineLink({
  apiName: "serviceMaintainsGovernance",
  one: {
    object: objComplianceService,
    metadata: {
      apiName: "governanceRecords",
      displayName: "governanceRecords",
      pluralDisplayName: "governanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceArtifact,
    metadata: {
      apiName: "serviceRecord",
      displayName: "serviceRecord",
      pluralDisplayName: "serviceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceId",
});

export const linkVerificationCoversAnchor = defineLink({
  apiName: "verificationCoversAnchor",
  one: {
    object: objCitationVerification,
    metadata: {
      apiName: "anchorRecords",
      displayName: "anchorRecords",
      pluralDisplayName: "anchorRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "verificationRecord",
      displayName: "verificationRecord",
      pluralDisplayName: "verificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const actionVerifyRegulatoryAnchor = defineCreateObjectAction({
  objectType: objRegulatoryAnchor,
  apiName: "verify-regulatory-anchor",
  displayName: "Verify Regulatory Anchor",
  description: "Re-verify a regulatory anchor against the official eCFR versioner API and update the verifiedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    cfrTitle: reqStr(),
    chapter: reqStr(),
    subchapter: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyExportItem = defineCreateObjectAction({
  objectType: objExportClassification,
  apiName: "classify-export-item",
  displayName: "Classify Export Item",
  description: "Create or update a BIS EAR classification record for a commodity or technology.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    eccnCode: reqStr(),
    commodityDescription: reqStr(),
    classificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenExportLicense = defineCreateObjectAction({
  objectType: objLicenseScreening,
  apiName: "screen-export-license",
  displayName: "Screen Export License",
  description: "Initiate or record an export-license screening determination for a transaction.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    screeningDate: reqTs(),
    destinationCountry: reqStr(),
    screeningResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComplianceService = defineCreateObjectAction({
  objectType: objComplianceService,
  apiName: "register-compliance-service",
  displayName: "Register Compliance Service",
  description: "Register a new independent operator compliance service under the ISO 3166 USA-DOC leaf.",
  status: "active",
  parameterConfiguration: {
    serviceId: reqStr(),
    serviceName: reqStr(),
    operatorId: reqStr(),
    iso3166Leaf: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunCitationVerification = defineCreateObjectAction({
  objectType: objCitationVerification,
  apiName: "run-citation-verification",
  displayName: "Run Citation Verification",
  description: "Execute a full citation verification run across all regulatory anchors using the verify_citations tool.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    verifiedAt: reqTs(),
    totalAnchors: reqInt(),
    passedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
