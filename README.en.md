> 🌐 **Language / Idioma:** [🇧🇷 Português (BR)](./README.md) · **🇺🇸 English** · [🇪🇸 Español](./README.es.md)

# AI-native health record for healthcare and spirituality.

> An Open Health platform for longitudinal care and clinician-patient engagement, integrated with Gemini, Claude and ChatGPT.

> Connections with AI clients use MCP. Availability varies according to the client, connection mode and environment.

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26%20%2F%202025--06--18-2563eb)](https://modelcontextprotocol.io)
[![MCP Tools](https://img.shields.io/badge/MCP%20Catalog-34%20Tools%20(1%20Public%20%2B%2033%20Clinical)-0d9488)](./mcp/catalog.json)
[![HL7 FHIR R4](https://img.shields.io/badge/Open%20Health-HL7%20FHIR%20R4-0284c7)](./mcp/catalog.json)
[![Languages](https://img.shields.io/badge/Languages-pt--BR%20%C2%B7%20EN%20%C2%B7%20ES-4f46e5)](./README.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b)](./LICENSE)

**[Explore the platform](https://www.regenere.digital/br/fast-cadastro/)** · **[View MCP documentation](./mcp/en/README.md)**

---

## 1. Value Proposition and 3-Layer Extensible Architecture

**Regenere.Digital** is an **AI-native** electronic health record built on the **Open Health (`HL7 FHIR R4`)** standard for longitudinal care, healthcare and spirituality and native AI assistant integration through the **Model Context Protocol (`MCP`)**.

- **Layer 1 (Clinical Core):** longitudinal health record, validated spirituality and well-being scales (`WHO-5`, `FICA`, `P-DUREL`, `SRCOPE-14`), longitudinal tracking of more than `130` laboratory biomarkers, serial vital signs, consent-based voice-assisted documentation, digital prescribing, private telemedicine and Multi-Agent integration via MCP.
- **Layer 2 (On-Demand Add-On Modules):** Multiprofessional Triage and Intake, Clinical Dentistry and new specialty modules.
- **Layer 3 (On-Demand Institutional Extensions):** Multi-Unit Management and Federation, Operational Reporting and Accountability.

*Activation of add-on modules and institutional extensions depends on the contracted plan and organization configuration.*

---

## 2. MCP vs. HL7 FHIR R4 and Sovereign Data Boundary

- **MCP (Model Context Protocol):** open connection protocol for AI assistants and developer clients (`Gemini`, `Claude`, `ChatGPT`, IDEs and SDKs) over **Streamable HTTP JSON-RPC 2.0** (`2025-03-26` and `2025-06-18`, with `2024-11-05` initialize handshake compatibility).
- **Open Health (`HL7 FHIR R4`):** international clinical interoperability standard used for structuring health record resources and the consented care bridge.
- **Health Record Sovereignty (`Regenere.Digital` × `Elevare.World`):** the clinical health record belongs exclusively to **Regenere.Digital**. **Elevare.World** operates as a dedicated welcoming network that, solely upon explicit data-subject consent, sends a care summary in a strictly unidirectional flow over the Open Health bridge (`HL7 FHIR R4`), persisted as a snapshot in Regenere with zero clinical data returned to Elevare.
- **Regulatory Alignment:** clinical and privacy governance is designed in alignment with Brazil LGPD (`Law 13.709/2018`) and CFM Resolutions (`1.821/2007`, `2.217/2018`, `2.299/2021`, `2.314/2022`), including operational terms `MCP-TERMS-2026-V2` and mandatory draft-only clinical writes.

---

## 3. Validated Clinical Spirituality and Well-Being Protocols

| Scale | Full Name | Individual Origin and Validation | HL7 FHIR R4 Resource |
| :--- | :--- | :--- | :---: |
| **`WHO-5`** | WHO-5 Well-Being Index | World Health Organization (WHO); psychometric review by Topp et al. (2015); Brazilian validation by Souza and Hidalgo (2012, FMUSP). | `Observation` |
| **`FICA`** | FICA Spiritual History Tool (Faith, Importance, Community, Address in Care) | Developed by Dr. Christina Puchalski and colleagues at GWish / George Washington University (Puchalski and Romer, 2000; Borneman et al., 2010). | `QuestionnaireResponse` |
| **`P-DUREL`** | Duke University Religion Index (Portuguese Version, P-DUREL) | DUREL index by Koenig and Büssing (2010, Duke University); Portuguese validation by Lucchetti, Moreira-Almeida, Koenig et al. (2012). | `Observation` |
| **`SRCOPE-14`** | Brief Religious-Spiritual Coping Scale (SRCOPE-14) | Derived from Brief RCOPE by Pargament, Feuille and Burdzy (2011); Brazilian adaptation by Panzini and Bandeira (2005). | `Observation` |

---

## 4. MCP Integration: Web Flows (OAuth 2.1) and Client Flows (Personal Key)

The Regenere MCP Server publishes the **Sanitized Public Profile of `34` tools** (`1` anonymous public scientific evidence tool on `/mcp/public` + `33` authenticated clinical, scheduling and location tools on `/mcp/fhir`).

| Resource | Production Endpoint (`PRD`) | Authentication |
| :--- | :--- | :--- |
| **Public Scientific MCP (`1` tool)** | `https://mcp.regenere.digital/mcp/public` | Anonymous (no key) |
| **Clinical MCP (`33` sanitized tools)** | `https://mcp.regenere.digital/mcp/fhir` | Bearer OAuth 2.1 or MCP Personal Key |
| **RFC 9728 Protected Resource Metadata** | `https://mcp.regenere.digital/.well-known/oauth-protected-resource` | Public (OAuth 2.1 discovery) |
| **RFC 8414 Authorization Server Metadata** | `https://bff.regenere.digital/.well-known/oauth-authorization-server` | Public (OAuth 2.1 discovery) |
| **OAuth 2.1 Consent Screen (PEP Web)** | `https://ehr.regenere.digital/oauth/consent` | Clinician login + `MCP-TERMS-2026-V2` acceptance |

- **Web Flow (OAuth 2.1 + PKCE `S256` + DCR `RFC 7591`):** connect [Claude Web](./examples/web/claude-web-connector.md), [ChatGPT Web](./examples/web/chatgpt-web-connector.md) or [Gemini Enterprise / Vertex AI](./examples/web/gemini-web-enterprise-connector.md) without managing static keys.
- **Client / Desktop / CLI / SDK Flow:** use the native Custom Connector in [Claude Desktop](./examples/clients/claude-desktop-oauth-connector.md) or configure your MCP Personal Key strictly through the `REGENERE_MCP_KEY` environment variable (never in CLI arguments) for [Claude Code](./examples/clients/claude-code.mcp.json), [OpenAI Codex](./examples/clients/chatgpt-codex-config.toml), [OpenAI Responses API](./examples/clients/openai-responses-mcp.mjs), [Gemini CLI](./examples/clients/gemini-cli-settings.json), [Google GenAI SDK](./examples/clients/gemini-genai-mcp-client.mjs), [Cursor](./examples/clients/cursor-mcp.json) or [secure cURL](./examples/clients/curl-jsonrpc-examples.sh).

---

## 5. Client and Modality Compatibility Matrix

| Ecosystem | Modality | Auth Flow | Current Status | Factual Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Claude** | Web (claude.ai) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Validated in staging (awaiting production cutover)` (2026-12-07) | Full OAuth 2.1 handshake validated in E2E protocol testing; awaits coordinated production cutover and human web UI confirmation. |
| **Claude** | Client (Claude Code CLI) | Personal Key via .mcp.json (runtime env var) · Streamable HTTP | `Validated in staging (awaiting production cutover)` (2026-12-07) | Validated in staging over Streamable HTTP; configure strictly through .mcp.json without passing credentials in argv. |
| **Claude** | Client (Claude Desktop) | Native Custom Connector (OAuth 2.1 + PKCE S256) | `Contract-ready (pending client E2E validation)` (2026-12-08) | Native remote connector under Settings -> Connectors; no unpinned npm proxy packages. |
| **ChatGPT** | Web (chatgpt.com) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Contract-ready (pending client E2E validation)` (2026-12-08) | Origins https://chatgpt.com and https://chat.openai.com authorized in the OAuth 2.1 server; requires a workspace with Custom MCP Connectors enabled. |
| **ChatGPT / OpenAI** | Client (Codex CLI / Responses API) | Personal Key (bearer_token_env_var / process.env) · Streamable HTTP | `Validated in staging (awaiting production cutover)` (2026-12-07) | Compatible with config.toml (bearer_token_env_var) and Responses API (require_approval: always). |
| **Gemini** | Web (Gemini Enterprise / Vertex AI / gemini.google.com) | OAuth 2.1 (RFC 9728) · Streamable HTTP | `Contract-ready (pending client E2E validation)` (2026-12-08) | Native Streamable HTTP compatible with Gemini Enterprise and Vertex AI; origin https://gemini.google.com is allowlisted in OAuth, subject to Google account support. |
| **Gemini** | Client (Gemini CLI / Google GenAI SDK / Antigravity) | Personal Key via settings.json (httpUrl + runtime env var) · Streamable HTTP | `Contract-ready (pending client E2E validation)` (2026-12-08) | Requires httpUrl in ~/.gemini/settings.json without passing credentials through argv. |
| **Any MCP Client** | Public Scientific Endpoint (/mcp/public) | Anonymous (no credential) · Streamable HTTP JSON-RPC 2.0 | `Validated in staging (awaiting production cutover)` (2026-12-08) | Exposes exclusively query_pub_regenere_scientific_evidence without authentication. |

---

## 6. Trilingual Documentation Hub and AI-to-AI Discovery

| Resource | 🇧🇷 Português (BR) | 🇺🇸 English | 🇪🇸 Español |
| :--- | :--- | :--- | :--- |
| **Repository Overview** | [README.md](./README.md) | [README.en.md](./README.en.md) | [README.es.md](./README.es.md) |
| **MCP Technical Guide (`34` Tools)** | [mcp/pt-BR/README.md](./mcp/pt-BR/README.md) | [mcp/en/README.md](./mcp/en/README.md) | [mcp/es/README.md](./mcp/es/README.md) |
| **Machine-Readable Catalog (JSON)** | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) |
| **AI-to-AI Manifest (`llms.txt`)** | [llms.txt](./llms.txt) · [llm/readllms.txt](./llm/readllms.txt) | [llms.en.txt](./llms.en.txt) | [llms.es.txt](./llms.es.txt) |
| **Web Examples (OAuth 2.1)** | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) |
| **Client / CLI / SDK Examples** | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) |

---

## 7. Security, Draft-Only Clinical Governance and License

- **Fail-Closed Opaque Introspection (`503`):** all Bearer credentials (OAuth 2.1 and MCP Personal Keys) are `32-byte` CSPRNG opaque tokens validated in real time by the authorization server, with immediate revocation (`RFC 7009`) and server-derived `clinicKey` tenant isolation.
- **Clinician Sovereignty (Draft-Only Writes):** every clinical health record write enters exclusively as a reviewable draft according to each FHIR resource contract (`Observation: preliminary`, `QuestionnaireResponse: in-progress`, `Procedure: preparation`, `MedicationRequest: draft/proposal`, `CarePlan: draft/plan`), with Before vs. After auditing in the EHR.
- **Documentation License:** released under the [MIT](./LICENSE) license. All example payloads and prompts use strictly fictional and synthetic data.
