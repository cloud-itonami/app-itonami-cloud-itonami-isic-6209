<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-6209 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-620-v1`
- **Display Name**: ISIC-6209 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isic6209ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic6209ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 11 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isic6209SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISIC-6209).
- `Isic6209ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.SangyoKeizaiBunrui.
- `Isic6209CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISIC-6209 concepts to external registries.
- `Isic6209Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISIC-6209.
