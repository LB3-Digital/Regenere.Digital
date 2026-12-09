> 🌐 **Idioma / Language:** [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [📚 Guia MCP](../../mcp/pt-BR/README.md)

# Exemplos de Integração Client / Desktop / CLI / SDK (Chave Pessoal MCP)

## Regras Obrigatórias de Segurança

1. **Nunca passe sua Chave Pessoal MCP em argumentos de linha de comando (`argv`):** argumentos ficam expostos em listas de processos do sistema operacional e histórico do shell.
2. **Nunca utilize proxies npm sem versão fixada com credenciais clínicas:** utilize sempre transporte Streamable HTTP nativo ou Custom Connector OAuth 2.1 nativo.
3. **Armazene o segredo exclusivamente na variável de ambiente `REGENERE_MCP_KEY` em memória:**

```bash
# Linux / macOS (sem gravar no histórico do shell)
read -rs REGENERE_MCP_KEY && export REGENERE_MCP_KEY
```

```powershell
# Windows PowerShell (leitura mascarada em memória)
$sec = Read-Host -Prompt "REGENERE_MCP_KEY" -AsSecureString
$env:REGENERE_MCP_KEY = [System.Net.NetworkCredential]::new("", $sec).Password
```

4. **Dados Fictícios:** todos os exemplos utilizam exclusivamente dados sintéticos. O cabeçalho `X-MCP-Client-Name` é opcional e serve apenas como telemetria não autoritativa.

## Índice de Exemplos Prontos

| Cliente / SDK | Arquivo | Autenticação Segura |
| :--- | :--- | :--- |
| **Claude Desktop** | [claude-desktop-oauth-connector.md](./claude-desktop-oauth-connector.md) | Custom Connector Nativo (OAuth 2.1) |
| **Claude Code CLI** | [claude-code.mcp.json](./claude-code.mcp.json) | `.mcp.json` lendo `${REGENERE_MCP_KEY}` em runtime |
| **OpenAI Codex CLI** | [chatgpt-codex-config.toml](./chatgpt-codex-config.toml) | `bearer_token_env_var = "REGENERE_MCP_KEY"` |
| **OpenAI Responses API** | [openai-responses-mcp.mjs](./openai-responses-mcp.mjs) | `process.env` + `require_approval: "always"` |
| **Gemini CLI** | [gemini-cli-settings.json](./gemini-cli-settings.json) | `httpUrl` + `${REGENERE_MCP_KEY}` em runtime |
| **Google GenAI SDK** | [gemini-genai-mcp-client.mjs](./gemini-genai-mcp-client.mjs) | `StreamableHTTPClientTransport` + `process.env` |
| **Cursor / Windsurf** | [cursor-mcp.json](./cursor-mcp.json) | `${env:REGENERE_MCP_KEY}` em runtime |
| **cURL / PowerShell** | [curl-jsonrpc-examples.sh](./curl-jsonrpc-examples.sh) | `curl --config -` via `stdin` + bloco PowerShell |
