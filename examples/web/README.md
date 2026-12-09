> 🌐 **Idioma / Language:** [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [📚 Guia MCP](../../mcp/pt-BR/README.md)

# Exemplos de Integração Web (OAuth 2.1 + PKCE `S256` + DCR `RFC 7591`)

Os assistentes Web conectam ao servidor MCP clínico do **Regenere.Digital** utilizando descoberta automática **OAuth 2.1 (`RFC 9728` e `RFC 8414`)**, registro dinâmico público (**DCR `RFC 7591`**) com allowlist WHATWG de `redirect_uri`, **PKCE `S256`** obrigatório e tela de consentimento única no PEP Web (`https://ehr.regenere.digital/oauth/consent`).

## Fluxo de Autenticação OAuth 2.1

```mermaid
sequenceDiagram
    autonumber
    participant Client as Assistente Web (Claude / ChatGPT / Gemini)
    participant MCP as Regenere MCP (/mcp/fhir)
    participant BFF as Regenere OAuth 2.1 AS (BFF)
    participant PEP as PEP Web (/oauth/consent)
    Client->>MCP: POST /mcp/fhir (sem Authorization)
    MCP-->>Client: 401 + WWW-Authenticate (RFC 9728)
    Client->>MCP: GET /.well-known/oauth-protected-resource
    MCP-->>Client: resource + authorization_servers + scopes_supported
    Client->>BFF: GET /.well-known/oauth-authorization-server
    BFF-->>Client: Metadata OAuth 2.1 (PKCE S256 + DCR)
    Client->>BFF: POST /oauth/register (RFC 7591)
    BFF-->>Client: 201 client_id
    Client->>BFF: GET /oauth/authorize (code_challenge S256)
    BFF-->>PEP: 302 Redireciona para /oauth/consent
    PEP->>PEP: Login + Escolha de 1 vínculo + Aceite único MCP-TERMS-2026-V2
    PEP-->>Client: Callback com authorization_code + state
    Client->>BFF: POST /oauth/token (code + code_verifier PKCE)
    BFF-->>Client: 200 access_token + refresh_token (expires_in: 900)
    Client->>MCP: POST /mcp/fhir (Authorization: Bearer)
    MCP-->>Client: 200 OK (isolamento por clinicKey + modo rascunho)
```

## Guias por Assistente Web

| Assistente | Guia Passo a Passo | Transporte |
| :--- | :--- | :--- |
| **Claude Web (`claude.ai`)** | [claude-web-connector.md](./claude-web-connector.md) | Streamable HTTP + OAuth 2.1 |
| **ChatGPT Web (`chatgpt.com`)** | [chatgpt-web-connector.md](./chatgpt-web-connector.md) | Streamable HTTP + OAuth 2.1 |
| **Gemini Enterprise / Vertex AI / Web** | [gemini-web-enterprise-connector.md](./gemini-web-enterprise-connector.md) | Streamable HTTP + OAuth 2.1 |
