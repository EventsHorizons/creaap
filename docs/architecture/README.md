# Artefactos de arquitectura Scelu

## Fuente oficial de verdad (Scelu 3.0)

**Producto / Dominio:** [`SCELU_3_PRODUCT_BLUEPRINT.md`](./SCELU_3_PRODUCT_BLUEPRINT.md) **v3.1.0**  
**Arquitectura de sistema:** [`SCELU_3_SYSTEM_ARCHITECTURE.md`](./SCELU_3_SYSTEM_ARCHITECTURE.md) **v1.0.0**  
**AI Platform (Creative Intelligence Engine):** [`SCELU_3_AI_PLATFORM.md`](./SCELU_3_AI_PLATFORM.md) **v1.1.0**  
**Implementation Playbook (Cursor AI):** [`SCELU_3_IMPLEMENTATION_PLAYBOOK.md`](./SCELU_3_IMPLEMENTATION_PLAYBOOK.md) **v1.0.0**  
**Frontend Architecture (Feature First):** [`SCELU_3_FRONTEND_ARCHITECTURE.md`](./SCELU_3_FRONTEND_ARCHITECTURE.md) **v1.2.0**  
**Design System (Visual Language):** [`SCELU_3_DESIGN_SYSTEM.md`](./SCELU_3_DESIGN_SYSTEM.md) **v1.2.0**  

Derivan de la [Product Constitution](../prompts/00.md) y Entregas 01–13.  
La IA **potencia** el Core Loop; no lo reemplaza ni maximiza dwell.  
Todo módulo, API, UI, infra, modelo y ADR futuro debe trazarse a estos documentos.

Contratos A1–A10 son **hijos** del Blueprint (detalle operativo). Si hay conflicto: Blueprint §0 + ADR.

---

## Contratos A1–A10

| ID | Archivo | Estado |
|----|---------|--------|
| A1 | [A1_product_core.md](./A1_product_core.md) | Actualizado · apunta a Blueprint 3.0 |
| A2 | [A2_experience_map.md](./A2_experience_map.md) | Actualizado Entrega 02 |
| A3 | [A3_design_contract.md](./A3_design_contract.md) | Actualizado Entrega 03 |
| A4 | [A4_data_domain.md](./A4_data_domain.md) | Sync parcial (DNA shipped; ver Blueprint §0 C-04) |
| A5 | [A5_service_contract.md](./A5_service_contract.md) | Incluye monetización / plus |
| A6 | Trust | Cubierto en Blueprint §5–§8 + threat model |
| A7 Growth | [A7_growth_contract.md](./A7_growth_contract.md) | Actualizado E10 |
| A7 Monetization | [A7_monetization_contract.md](./A7_monetization_contract.md) | Actualizado E12 |
| A8 | [A8_qa_release.md](./A8_qa_release.md) | Cert partial |
| A9 | [A9_differentiation.md](./A9_differentiation.md) | PLUS / E13 |
| A10 | [A10_delivery_plan.md](./A10_delivery_plan.md) | Secuencia de entregas |

**Entregas:** [`01`](./ENTREGA_01.md) · [`02`](./ENTREGA_02.md) · [`03`](./ENTREGA_03.md) · [`04`](./ENTREGA_04.md) · [`05`](./ENTREGA_05.md) · [`06`](./ENTREGA_06.md) · [`07`](./ENTREGA_07.md) · [`08`](./ENTREGA_08.md) · [`09`](./ENTREGA_09.md) · [`10`](./ENTREGA_10.md) · [`12`](./ENTREGA_12.md) · [`13`](./ENTREGA_13.md) · **11 Pending**

**QA / Release:** [`A8_qa_release.md`](./A8_qa_release.md) · [`../qa/certification-status.json`](../qa/certification-status.json)

**Roadmap:** [`../roadmap/scelu-roadmap-v2.json`](../roadmap/scelu-roadmap-v2.json) · [`THREAT_MODEL_V1.md`](./THREAT_MODEL_V1.md)  
**Icon Language:** [`SCELU_ICON_LANGUAGE.md`](./SCELU_ICON_LANGUAGE.md)  
**PLUS:** [`../../plus/scelu-plus-v2.json`](../../plus/scelu-plus-v2.json)

**Config en código:** `apps/mobile/src/config/`, `apps/api/src/config/scelu.config.ts`, `packages/types/src/scelu.ts`

**Plan maestro legacy:** [`scelu.md`](../scelu.md) (subordinado al Blueprint 3.0)
