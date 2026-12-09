> 🌐 [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [↩️ Fluxos Web](./README.md)

# Claude Web (`claude.ai`): Custom MCP Connector (OAuth 2.1)

## Conexão Clínica Autenticada (`/mcp/fhir`)

1. Acesse `https://claude.ai` e abra **Settings** (ou **Customize**) -> **Connectors**.
2. Clique em **+ Add custom connector**.
3. Informe o nome `Regenere.Digital` e a URL `https://mcp.regenere.digital/mcp/fhir`.
4. Clique em **Connect**: o Claude descobre automaticamente `/.well-known/oauth-protected-resource` (`RFC 9728`), executa DCR (`RFC 7591`) com PKCE `S256` e abre `https://ehr.regenere.digital/oauth/consent`.
5. Faça login com sua conta clínica, selecione exatamente **1 vínculo de unidade** e confirme o aceite único do termo `MCP-TERMS-2026-V2`.
6. Teste a conexão em uma nova conversa: *"Execute `fhir_get_capability_statement` para confirmar as permissões ativas da minha unidade."* *(Dados fictícios.)*

## Conexão Pública Científica Sem Credencial (`/mcp/public`)

Para consultar apenas evidências científicas com DOI (`WHO-5`, `FICA`, `P-DUREL`, `SRCOPE-14`) sem conta clínica, adicione separadamente `https://mcp.regenere.digital/mcp/public` sem autenticação.
