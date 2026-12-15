export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-doc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166usadocexportcontrol" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDoc" as const;
export const ONTOLOGY_DISPLAY_NAME = "Commerce/BIS Export-Control Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for navigating Department of Commerce regulatory compliance, BIS EAR classification, and export-license screening under ISO 3166 USA-DOC." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-usa-doc-export-control-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryAnchor": "anchorId",
  "ExportClassification": "classificationId",
  "LicenseScreening": "screeningId",
  "ComplianceService": "serviceId",
  "GovernanceArtifact": "artifactId",
  "CitationVerification": "verificationId"
} as const;
export const ACTION_BINDINGS = {
  "verify-regulatory-anchor": {
    "objectType": "RegulatoryAnchor",
    "primaryKey": "anchorId"
  },
  "classify-export-item": {
    "objectType": "ExportClassification",
    "primaryKey": "classificationId"
  },
  "screen-export-license": {
    "objectType": "LicenseScreening",
    "primaryKey": "screeningId"
  },
  "register-compliance-service": {
    "objectType": "ComplianceService",
    "primaryKey": "serviceId"
  },
  "run-citation-verification": {
    "objectType": "CitationVerification",
    "primaryKey": "verificationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
