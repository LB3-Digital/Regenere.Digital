> 🌐 [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [↩️ Fluxos Web](./README.md)

# ChatGPT Web (`chatgpt.com`): Custom MCP Connector (OAuth 2.1)

## Pré-Requisito

Workspace ou conta ChatGPT com **Custom MCP Connectors** habilitado pelo administrador.

## Passo a Passo

1. Acesse `https://chatgpt.com` e abra **Settings** -> **Apps & Connectors**.
2. Clique em **Add custom MCP server**.
3. Informe o nome `Regenere.Digital` e a URL `https://mcp.regenere.digital/mcp/fhir`.
4. Selecione autenticação **OAuth** sem informar `client_secret` (cliente público PKCE `S256` com DCR `RFC 7591` para origens `https://chatgpt.com` e `https://chat.openai.com`).
5. Conclua o login clínico, seleção de vínculo e aceite `MCP-TERMS-2026-V2` na tela `https://ehr.regenere.digital/oauth/consent`.
6. Valide a sessão solicitando: *"Chame `fhir_get_capability_statement` para listar as capacidades habilitadas na minha unidade."* *(Dados fictícios.)*

## Endpoint Público Científico (`/mcp/public`)

Para acesso anônimo somente leitura a evidências científicas com DOI, conecte `https://mcp.regenere.digital/mcp/public` sem OAuth.
