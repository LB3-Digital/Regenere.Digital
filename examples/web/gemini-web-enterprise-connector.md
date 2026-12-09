> 🌐 [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [↩️ Fluxos Web](./README.md)

# Gemini Enterprise, Vertex AI Agent Studio e Gemini Web (OAuth 2.1)

## Nota Factual de Disponibilidade

O servidor MCP do Regenere utiliza transporte **Streamable HTTP JSON-RPC 2.0** (requisito do ecossistema Google Cloud) e contempla `https://gemini.google.com` na allowlist OAuth 2.1. A disponibilidade de conectores MCP customizados diretamente na interface consumidora `gemini.google.com` varia conforme a liberação do Google para o perfil da conta. Quando indisponível na interface web consumidora, utilize [Gemini CLI](../clients/gemini-cli-settings.json) ou [Google GenAI SDK](../clients/gemini-genai-mcp-client.mjs).

## Configuração em Gemini Enterprise / Vertex AI Agent Studio

1. No console do **Gemini Enterprise** ou **Vertex AI Agent Studio**, crie uma nova **Custom MCP Tool**.
2. Selecione transporte **Streamable HTTP**.
3. Para acesso clínico autenticado, informe `https://mcp.regenere.digital/mcp/fhir` com autenticação **OAuth 2.1** (`RFC 9728` / `RFC 8414`, PKCE `S256`).
4. Para consulta científica pública sem credencial, informe `https://mcp.regenere.digital/mcp/public`.
5. Após autorização em `https://ehr.regenere.digital/oauth/consent`, valide com `fhir_get_capability_statement` (ou `query_pub_regenere_scientific_evidence` no endpoint público).
