> 🌐 **Idioma / Language:** **🇧🇷 Português (BR) [Padrão]** · [🇺🇸 English](./README.en.md) · [🇪🇸 Español](./README.es.md)

# Prontuário AI-native para saúde e espiritualidade.

> Plataforma Open Health para cuidado longitudinal e engajamento médico-paciente, integrada com Gemini, Claude e ChatGPT.

> As conexões com clientes de IA usam MCP. A disponibilidade varia conforme o cliente, a modalidade de conexão e o ambiente.

[![MCP Streamable HTTP](https://img.shields.io/badge/MCP-Streamable%20HTTP%202025--03--26%20%2F%202025--06--18-2563eb)](https://modelcontextprotocol.io)
[![MCP Tools](https://img.shields.io/badge/MCP%20Catalog-34%20Tools%20(1%20P%C3%BAblica%20%2B%2033%20Cl%C3%ADnicas)-0d9488)](./mcp/catalog.json)
[![HL7 FHIR R4](https://img.shields.io/badge/Open%20Health-HL7%20FHIR%20R4-0284c7)](./mcp/catalog.json)
[![Languages](https://img.shields.io/badge/Languages-pt--BR%20%C2%B7%20EN%20%C2%B7%20ES-4f46e5)](./README.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b)](./LICENSE)

**[Conhecer a plataforma](https://www.regenere.digital/br/fast-cadastro/)** · **[Consultar a documentação MCP](./mcp/pt-BR/README.md)**

---

## 1. Proposta de Valor e Arquitetura em 3 Camadas

**Regenere.Digital** é um prontuário eletrônico **AI-native** construído sob o padrão **Open Health (`HL7 FHIR R4`)** para cuidado longitudinal, saúde e espiritualidade e integração nativa com assistentes de IA por meio do **Model Context Protocol (`MCP`)**.

- **Camada 1 (Núcleo Clínico):** prontuário longitudinal, protocolos validados de espiritualidade (`WHO-5`, `FICA`, `P-DUREL`, `SRCOPE-14`), acompanhamento de mais de `130` biomarcadores laboratoriais, sinais vitais seriados, documentação assistida por voz sob consentimento, prescrição digital, teleconsulta privativa e integração com Multi-Agentes via MCP.
- **Camada 2 (Módulos Adicionais sob demanda):** Triagem e Acolhimento Multiprofissional, Odontologia Clínica e novos módulos especializados.
- **Camada 3 (Extensões Institucionais sob demanda):** Gestão Multiunidade e Federação, Relatórios Operacionais e Prestação de Contas.

*A ativação de módulos adicionais e extensões institucionais depende do plano contratado e da configuração da organização.*

---

## 2. MCP vs. HL7 FHIR R4 e Fronteira Soberana de Dados

- **MCP (Model Context Protocol):** protocolo aberto de conexão para clientes e assistentes de IA (`Gemini`, `Claude`, `ChatGPT`, IDEs e SDKs) sobre transporte **Streamable HTTP JSON-RPC 2.0** (`2025-03-26` e `2025-06-18`, com retrocompatibilidade de handshake `2024-11-05`).
- **Open Health (`HL7 FHIR R4`):** padrão internacional de interoperabilidade clínica adotado na estruturação dos recursos do prontuário e na ponte assistencial consentida.
- **Soberania do Prontuário (`Regenere.Digital` × `Elevare.World`):** o prontuário clínico pertence exclusivamente ao **Regenere.Digital**. O **Elevare.World** atua como rede própria de acolhimento que, somente mediante consentimento expresso do titular, envia um resumo assistencial em fluxo estritamente unidirecional pela ponte Open Health (`HL7 FHIR R4`), persistido como snapshot no Regenere, sem retorno de dados clínicos ao Elevare.
- **Conformidade Regulatória:** a governança clínica e de privacidade é projetada em alinhamento à **LGPD (`Lei nº 13.709/2018`)** e às Resoluções do **CFM (`1.821/2007`, `2.217/2018`, `2.299/2021`, `2.314/2022`)**, com termo operacional `MCP-TERMS-2026-V2` e modo rascunho obrigatório para toda escrita clínica.

---

## 3. Protocolos Clínicos de Espiritualidade e Bem-Estar

| Escala | Nome Completo | Origem e Validação Individual | Recurso HL7 FHIR R4 |
| :--- | :--- | :--- | :---: |
| **`WHO-5`** | Índice de Bem-Estar de 5 Itens da OMS | Organização Mundial da Saúde (OMS); revisão psicométrica Topp et al. (2015); validação brasileira por Souza e Hidalgo (2012, FMUSP). | `Observation` |
| **`FICA`** | Anamnese Espiritual FICA (Faith, Importance, Community, Address in Care) | Desenvolvida pela Dra. Christina Puchalski e colaboradores no GWish / George Washington University (Puchalski e Romer, 2000; Borneman et al., 2010). | `QuestionnaireResponse` |
| **`P-DUREL`** | Índice de Religiosidade da Universidade Duke (Versão em Português) | Índice DUREL de Koenig e Büssing (2010, Duke University); validação em português por Lucchetti, Moreira-Almeida, Koenig et al. (2012). | `Observation` |
| **`SRCOPE-14`** | Escala Breve de Coping Religioso-Espiritual (14 itens) | Derivada da Brief RCOPE de Pargament, Feuille e Burdzy (2011); adaptação brasileira de Panzini e Bandeira (2005). | `Observation` |

---

## 4. Integração MCP: Fluxos Web (OAuth 2.1) e Client (Chave Pessoal)

O servidor MCP do Regenere publica o **Perfil Público Sanitizado de `34` ferramentas** (`1` ferramenta científica pública anônima em `/mcp/public` + `33` ferramentas clínicas, de agenda e de localidades autenticadas em `/mcp/fhir`).

| Recurso | Endpoint de Produção (`PRD`) | Autenticação |
| :--- | :--- | :--- |
| **MCP Público Científico (`1` tool)** | `https://mcp.regenere.digital/mcp/public` | Anônimo (sem chave) |
| **MCP Clínico (`33` tools sanitizadas)** | `https://mcp.regenere.digital/mcp/fhir` | Bearer OAuth 2.1 ou Chave Pessoal MCP |
| **RFC 9728 Protected Resource Metadata** | `https://mcp.regenere.digital/.well-known/oauth-protected-resource` | Público (descoberta OAuth 2.1) |
| **RFC 8414 Authorization Server Metadata** | `https://bff.regenere.digital/.well-known/oauth-authorization-server` | Público (descoberta OAuth 2.1) |
| **Tela de Consentimento OAuth 2.1 (PEP Web)** | `https://ehr.regenere.digital/oauth/consent` | Login clínico + aceite `MCP-TERMS-2026-V2` |

- **Fluxo Web (OAuth 2.1 + PKCE `S256` + DCR `RFC 7591`):** conecte [Claude Web](./examples/web/claude-web-connector.md), [ChatGPT Web](./examples/web/chatgpt-web-connector.md) ou [Gemini Enterprise / Vertex AI](./examples/web/gemini-web-enterprise-connector.md) sem gerenciar chaves estáticas.
- **Fluxo Client / Desktop / CLI / SDK:** utilize o Custom Connector nativo do [Claude Desktop](./examples/clients/claude-desktop-oauth-connector.md) ou configure sua Chave Pessoal MCP exclusivamente via variável de ambiente `REGENERE_MCP_KEY` (nunca em argumentos de linha de comando) em [Claude Code](./examples/clients/claude-code.mcp.json), [OpenAI Codex](./examples/clients/chatgpt-codex-config.toml), [OpenAI Responses API](./examples/clients/openai-responses-mcp.mjs), [Gemini CLI](./examples/clients/gemini-cli-settings.json), [Google GenAI SDK](./examples/clients/gemini-genai-mcp-client.mjs), [Cursor](./examples/clients/cursor-mcp.json) ou [cURL seguro](./examples/clients/curl-jsonrpc-examples.sh).

---

## 5. Matriz de Compatibilidade por Cliente e Modalidade

| Ecossistema | Modalidade | Fluxo de Autenticação | Estado Atual | Observação Factual |
| :--- | :--- | :--- | :--- | :--- |
| **Claude** | Web (claude.ai) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Validado em homologação (aguardando corte PRD)` (2026-12-07) | Handshake OAuth 2.1 completo validado em protocolo E2E; aguarda promoção coordenada de produção e verificação em conta humana. |
| **Claude** | Client (Claude Code CLI) | Chave Pessoal via .mcp.json (env var em runtime) · Streamable HTTP | `Validado em homologação (aguardando corte PRD)` (2026-12-07) | Validado em homologação com Streamable HTTP; utilizar exclusivamente .mcp.json sem passar credencial em argv. |
| **Claude** | Client (Claude Desktop) | Custom Connector Nativo (OAuth 2.1 + PKCE S256) | `Pronto por contrato (pendente validação E2E no cliente)` (2026-12-08) | Conector remoto nativo em Settings -> Connectors; sem uso de proxies npm não fixados. |
| **ChatGPT** | Web (chatgpt.com) | OAuth 2.1 + PKCE S256 + DCR (RFC 7591) | `Pronto por contrato (pendente validação E2E no cliente)` (2026-12-08) | Origens https://chatgpt.com e https://chat.openai.com autorizadas no servidor OAuth 2.1; requer workspace com Custom MCP Connectors habilitado. |
| **ChatGPT / OpenAI** | Client (Codex CLI / Responses API) | Chave Pessoal (bearer_token_env_var / process.env) · Streamable HTTP | `Validado em homologação (aguardando corte PRD)` (2026-12-07) | Compatível com config.toml (bearer_token_env_var) e Responses API (require_approval: always). |
| **Gemini** | Web (Gemini Enterprise / Vertex AI / gemini.google.com) | OAuth 2.1 (RFC 9728) · Streamable HTTP | `Pronto por contrato (pendente validação E2E no cliente)` (2026-12-08) | Streamable HTTP nativo compatível com Gemini Enterprise e Vertex AI; origem https://gemini.google.com autorizada em allowlist OAuth, sujeita ao suporte do plano Google. |
| **Gemini** | Client (Gemini CLI / Google GenAI SDK / Antigravity) | Chave Pessoal via settings.json (httpUrl + env var em runtime) · Streamable HTTP | `Pronto por contrato (pendente validação E2E no cliente)` (2026-12-08) | Configurar obrigatoriamente httpUrl em ~/.gemini/settings.json sem passar credencial por argv. |
| **Qualquer Cliente MCP** | Público Científico (/mcp/public) | Anônimo (sem credencial) · Streamable HTTP JSON-RPC 2.0 | `Validado em homologação (aguardando corte PRD)` (2026-12-08) | Expõe exclusivamente a ferramenta query_pub_regenere_scientific_evidence sem autenticação. |

---

## 6. Central de Documentação Trilíngue e Descoberta AI-to-AI

| Recurso | 🇧🇷 Português (BR) | 🇺🇸 English | 🇪🇸 Español |
| :--- | :--- | :--- | :--- |
| **Visão Geral do Repositório** | [README.md](./README.md) | [README.en.md](./README.en.md) | [README.es.md](./README.es.md) |
| **Guia Técnico MCP (`34` Tools)** | [mcp/pt-BR/README.md](./mcp/pt-BR/README.md) | [mcp/en/README.md](./mcp/en/README.md) | [mcp/es/README.md](./mcp/es/README.md) |
| **Catálogo Máquina-Legível (JSON)** | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) | [mcp/catalog.json](./mcp/catalog.json) |
| **Manifesto AI-to-AI (`llms.txt`)** | [llms.txt](./llms.txt) · [llm/readllms.txt](./llm/readllms.txt) | [llms.en.txt](./llms.en.txt) | [llms.es.txt](./llms.es.txt) |
| **Exemplos Web (OAuth 2.1)** | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) | [examples/web/README.md](./examples/web/README.md) |
| **Exemplos Client / CLI / SDK** | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) | [examples/clients/README.md](./examples/clients/README.md) |

---

## 7. Segurança, Modo Rascunho e Licença

- **Introspecção Opaca Fail-Closed (`503`):** todas as credenciais Bearer (OAuth 2.1 e Chave Pessoal MCP) são tokens opacos CSPRNG (`32 bytes`) validados em tempo real pelo servidor de autorização, com revogação imediata (`RFC 7009`) e vínculo de unidade (`clinicKey`) derivado exclusivamente do servidor.
- **Soberania Clínica (Modo Rascunho):** toda escrita clínica em prontuário entra como rascunho revisável conforme o estado FHIR de cada recurso (`Observation: preliminary`, `QuestionnaireResponse: in-progress`, `Procedure: preparation`, `MedicationRequest: draft/proposal`, `CarePlan: draft/plan`), com auditoria Antes × Depois no PEP.
- **Licença da Documentação:** distribuída sob licença [MIT](./LICENSE). Todo exemplo de payload e prompt utiliza exclusivamente dados fictícios e sintéticos.
