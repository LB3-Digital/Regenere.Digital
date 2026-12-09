> 🌐 **Idioma / Language:** [🇧🇷 Português (BR)](./README.md) · [🇺🇸 English](./README.en.md) · **🇪🇸 Español**

# Historia clínica AI-native para salud y espiritualidad.

> Plataforma Open Health para atención longitudinal y vinculación entre profesionales de salud y pacientes, integrada con Gemini, Claude y ChatGPT.

> Las conexiones con clientes de IA utilizan MCP. La disponibilidad varía según el cliente, la modalidad de conexión y el entorno.

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26%20%2F%202025--06--18-2563eb)](https://modelcontextprotocol.io)
[![MCP Tools](https://img.shields.io/badge/MCP%20Catalog-34%20Tools%20(1%20P%C3%BAblica%20%2B%2033%20Cl%C3%ADnicas)-0d9488)](./mcp/catalog.json)
[![HL7 FHIR R4](https://img.shields.io/badge/Open%20Health-HL7%20FHIR%20R4-0284c7)](./mcp/catalog.json)
[![Languages](https://img.shields.io/badge/Languages-pt--BR%20%C2%B7%20EN%20%C2%B7%20ES-4f46e5)](./README.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b)](./LICENSE)

**[Conocer la plataforma](https://www.regenere.digital/br/fast-cadastro/)** · **[Consultar la documentación MCP](./mcp/es/README.md)**

---

## 1. Propuesta de Valor y Arquitectura Extensible en 3 Capas

**Regenere.Digital** es una historia clínica electrónica **AI-native** construida sobre el estándar **Open Health (`HL7 FHIR R4`)** para atención longitudinal, salud y espiritualidad e integración nativa con asistentes de IA mediante el **Model Context Protocol (`MCP`)**.

- **Capa 1 (Núcleo Clínico):** historia clínica longitudinal, protocolos validados de espiritualidad (`WHO-5`, `FICA`, `P-DUREL`, `SRCOPE-14`), seguimiento de más de `130` biomarcadores de laboratorio, signos vitales seriados, documentación asistida por voz con consentimiento, prescripción digital, teleconsulta privada e integración Multi-Agentes vía MCP.
- **Capa 2 (Módulos Adicionales bajo demanda):** Triaje y Acogimiento Multiprofesional, Odontología Clínica y nuevos módulos especializados.
- **Capa 3 (Extensiones Institucionales bajo demanda):** Gestión Multiunidad y Federación, Reportes Operativos y Rendición de Cuentas.

*La activación de módulos adicionales y extensiones institucionales depende del plan contratado y de la configuración de la organización.*

---

## 2. MCP vs. HL7 FHIR R4 y Frontera Soberana de Datos

- **MCP (Model Context Protocol):** protocolo abierto de conexión para clientes y asistentes de IA (`Gemini`, `Claude`, `ChatGPT`, IDEs y SDKs) sobre transporte **Streamable HTTP JSON-RPC 2.0** (`2025-03-26` y `2025-06-18`, con retrocompatibilidad de handshake `2024-11-05`).
- **Open Health (`HL7 FHIR R4`):** estándar internacional de interoperabilidad clínica utilizado para estructurar los recursos de la historia clínica y el puente asistencial consentido.
- **Soberanía de la Historia Clínica (`Regenere.Digital` × `Elevare.World`):** la historia clínica pertenece exclusivamente a **Regenere.Digital**. **Elevare.World** actúa como red propia de acogimiento que, únicamente mediante consentimiento expreso del titular, envía un resumen asistencial en flujo estrictamente unidireccional por el puente Open Health (`HL7 FHIR R4`), persistido como snapshot en Regenere sin retorno de datos clínicos a Elevare.
- **Alineación Regulatoria:** la gobernanza clínica y de privacidad está diseñada en alineación con la **LGPD (`Ley nº 13.709/2018`)** y las Resoluciones del **CFM (`1.821/2007`, `2.217/2018`, `2.299/2021`, `2.314/2022`)**, con término operativo `MCP-TERMS-2026-V2` y modo borrador obligatorio para toda escritura clínica.

---

## 3. Protocolos Clínicos de Espiritualidad y Bienestar

| Escala | Nombre Completo | Origen y Validación Individual | Recurso HL7 FHIR R4 |
| :--- | :--- | :--- | :---: |
| **`WHO-5`** | Índice de Bienestar de 5 Ítems de la OMS | Organización Mundial de la Salud (OMS); revisión psicométrica de Topp et al. (2015); validación brasileña por Souza e Hidalgo (2012, FMUSP). | `Observation` |
| **`FICA`** | Anamnesis Espiritual FICA (Faith, Importance, Community, Address in Care) | Desarrollada por la Dra. Christina Puchalski y colaboradores en GWish / George Washington University (Puchalski y Romer, 2000; Borneman et al., 2010). | `QuestionnaireResponse` |
| **`P-DUREL`** | Índice de Religiosidad de la Universidad Duke (Versión en Portugués, P-DUREL) | Índice DUREL de Koenig y Büssing (2010, Duke University); validación al portugués por Lucchetti, Moreira-Almeida, Koenig et al. (2012). | `Observation` |
| **`SRCOPE-14`** | Escala Breve de Afrontamiento Religioso-Espiritual (SRCOPE-14) | Derivada de Brief RCOPE de Pargament, Feuille y Burdzy (2011); adaptación brasileña de Panzini y Bandeira (2005). | `Observation` |

---

## 4. Integración MCP: Flujos Web (OAuth 2.1) y Client (Clave Personal)

El servidor MCP de Regenere publica el **Perfil Público Sanitizado de `34` herramientas** (`1` herramienta científica pública anónima en `/mcp/public` + `33` herramientas clínicas, de agenda y de sedes autenticadas en `/mcp/fhir`).

| Recurso | Endpoint de Producción (`PRD`) | Autenticación |
| :--- | :--- | :--- |
| **MCP Público Científico (`1` herramienta)** | `https://mcp.regenere.digital/mcp/public` | Anónimo (sin clave) |
| **MCP Clínico (`33` herramientas sanitizadas)** | `https://mcp.regenere.digital/mcp/fhir` | Bearer OAuth 2.1 o Clave Personal MCP |
| **RFC 9728 Protected Resource Metadata** | `https://mcp.regenere.digital/.well-known/oauth-protected-resource` | Público (descubrimiento OAuth 2.1) |
| **RFC 8414 Authorization Server Metadata** | `https://bff.regenere.digital/.well-known/oauth-authorization-server` | Público (descubrimiento OAuth 2.1) |
| **Pantalla de Consentimiento OAuth 2.1 (PEP Web)** | `https://ehr.regenere.digital/oauth/consent` | Inicio de sesión clínico + aceptación `MCP-TERMS-2026-V2` |

- **Flujo Web (OAuth 2.1 + PKCE `S256` + DCR `RFC 7591`):** conecta [Claude Web](./examples/web/claude-web-connector.md), [ChatGPT Web](./examples/web/chatgpt-web-connector.md) o [Gemini Enterprise / Vertex AI](./examples/web/gemini-web-enterprise-connector.md) sin administrar claves estáticas.
- **Flujo Client / Desktop / CLI / SDK:** utiliza el Custom Connector nativo en [Claude Desktop](./examples/clients/claude-desktop-oauth-connector.md) o configura tu Clave Personal MCP exclusivamente mediante la variable de entorno `REGENERE_MCP_KEY` (nunca en argumentos CLI) en [Claude Code](./examples/clients/claude-code.mcp.json), [OpenAI Codex](./examples/clients/chatgpt-codex-config.toml), [OpenAI Responses API](./examples/clients/openai-responses-mcp.mjs), [Gemini CLI](./examples/clients/gemini-cli-settings.json), [Google GenAI SDK](./examples/clients/gemini-genai-mcp-client.mjs), [Cursor](./examples/clients/cursor-mcp.json) o [cURL seguro](./examples/clients/curl-jsonrpc-examples.sh).

---

## 5. Matriz de Compatibilidad por Cliente y Modalidad

| Ecosistema | Modalidad | Flujo de Autenticación | Estado Actual | Observación Factual |
| :--- | :--- | :--- | :--- | :--- |
| **Claude** | Web (claude.ai) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Validado en homologación (aguardando corte a producción)` (2026-12-07) | Handshake OAuth 2.1 completo validado en prueba de protocolo E2E; aguarda promoción coordinada a producción y verificación en interfaz web. |
| **Claude** | Client (Claude Code CLI) | Clave Personal mediante .mcp.json (variable en runtime) · Streamable HTTP | `Validado en homologación (aguardando corte a producción)` (2026-12-07) | Validado en homologación sobre Streamable HTTP; configurar únicamente mediante .mcp.json sin pasar credenciales en argv. |
| **Claude** | Client (Claude Desktop) | Custom Connector Nativo (OAuth 2.1 + PKCE S256) | `Listo por contrato (pendiente validación E2E en cliente)` (2026-12-08) | Conector remoto nativo en Settings -> Connectors; sin proxies npm sin versión fijada. |
| **ChatGPT** | Web (chatgpt.com) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Listo por contrato (pendiente validación E2E en cliente)` (2026-12-08) | Orígenes https://chatgpt.com y https://chat.openai.com autorizados en el servidor OAuth 2.1; requiere workspace con Custom MCP Connectors habilitado. |
| **ChatGPT / OpenAI** | Client (Codex CLI / Responses API) | Clave Personal (bearer_token_env_var / process.env) · Streamable HTTP | `Validado en homologación (aguardando corte a producción)` (2026-12-07) | Compatible con config.toml (bearer_token_env_var) y Responses API (require_approval: always). |
| **Gemini** | Web (Gemini Enterprise / Vertex AI / gemini.google.com) | OAuth 2.1 (RFC 9728) · Streamable HTTP | `Listo por contrato (pendiente validación E2E en cliente)` (2026-12-08) | Streamable HTTP nativo compatible con Gemini Enterprise y Vertex AI; origen https://gemini.google.com autorizado en allowlist OAuth, sujeto al soporte de la cuenta Google. |
| **Gemini** | Client (Gemini CLI / Google GenAI SDK / Antigravity) | Clave Personal mediante settings.json (httpUrl + variable en runtime) · Streamable HTTP | `Listo por contrato (pendiente validación E2E en cliente)` (2026-12-08) | Requiere httpUrl en ~/.gemini/settings.json sin pasar credenciales mediante argv. |
| **Cualquier Cliente MCP** | Endpoint Público Científico (/mcp/public) | Anónimo (sin credencial) · Streamable HTTP JSON-RPC 2.0 | `Validado en homologación (aguardando corte a producción)` (2026-12-08) | Expone exclusivamente la herramienta query_pub_regenere_scientific_evidence sin autenticación. |

---

## 6. Central de Documentación Trilingüe y Descubrimiento AI-to-AI

| Recurso | 🇧🇷 Português (BR) | 🇺🇸 English | 🇪🇸 Español |
| :--- | :--- | :--- | :--- |
| **Resumen del Repositorio** | [README.md](./README.md) | [README.en.md](./README.en.md) | [README.es.md](./README.es.md) |
| **Guía Técnica MCP (`34` Herramientas)** | [mcp/pt-BR/README.md](./mcp/pt-BR/README.md) | [mcp/en/README.md](./mcp/en/README.md) | [mcp/es/README.md](./mcp/es/README.md) |
| **Catálogo Legible por Máquina (JSON)** | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) |
| **Manifiesto AI-to-AI (`llms.txt`)** | [llms.txt](./llms.txt) · [llm/readllms.txt](./llm/readllms.txt) | [llms.en.txt](./llms.en.txt) | [llms.es.txt](./llms.es.txt) |
| **Ejemplos Web (OAuth 2.1)** | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) |
| **Ejemplos Client / CLI / SDK** | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) |

---

## 7. Seguridad, Modo Borrador y Licencia

- **Introspección Opaca Fail-Closed (`503`):** todas las credenciales Bearer (OAuth 2.1 y Clave Personal MCP) son tokens opacos CSPRNG (`32 bytes`) validados en tiempo real por el servidor de autorización, con revocación inmediata (`RFC 7009`) y aislamiento de unidad (`clinicKey`) derivado exclusivamente del servidor.
- **Soberanía Clínica (Modo Borrador):** toda escritura clínica en la historia clínica ingresa exclusivamente como borrador revisable según el estado FHIR de cada recurso (`Observation: preliminary`, `QuestionnaireResponse: in-progress`, `Procedure: preparation`, `MedicationRequest: draft/proposal`, `CarePlan: draft/plan`), con auditoría Antes × Después en el PEP.
- **Licencia de Documentación:** distribuida bajo licencia [MIT](./LICENSE). Todos los ejemplos de payloads y prompts utilizan exclusivamente datos ficticios y sintéticos.
