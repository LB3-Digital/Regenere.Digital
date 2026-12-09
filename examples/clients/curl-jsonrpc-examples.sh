#!/usr/bin/env bash
# Exemplos seguros de cURL (Streamable HTTP JSON-RPC 2.0) para o Regenere MCP Server.
# Nunca passe tokens Bearer em argumentos de linha de comando; utilize curl --config - via stdin.
set -euo pipefail

# 1. Descoberta OAuth 2.1 Protected Resource Metadata (RFC 9728)
curl -sS "https://mcp.regenere.digital/.well-known/oauth-protected-resource"
echo ""

# 2. Descoberta OAuth 2.1 Authorization Server Metadata (RFC 8414)
curl -sS "https://bff.regenere.digital/.well-known/oauth-authorization-server"
echo ""

# 3. Listagem anônima de ferramentas no endpoint científico público (/mcp/public)
curl -sS -X POST "https://mcp.regenere.digital/mcp/public" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "MCP-Protocol-Version: 2025-03-26" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
echo ""

# 4. Chamada anônima de busca científica pública com dados sintéticos
curl -sS -X POST "https://mcp.regenere.digital/mcp/public" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "MCP-Protocol-Version: 2025-03-26" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"query_pub_regenere_scientific_evidence","arguments":{"query":"WHO-5 FICA HL7 FHIR R4","top_k":3}}}'
echo ""

# 5. Chamada autenticada em /mcp/fhir lendo REGENERE_MCP_KEY via stdin (zero exposição em ps/wmic)
if [ -n "${REGENERE_MCP_KEY:-}" ]; then
  printf 'header = "Authorization: Bearer %s"\n' "$REGENERE_MCP_KEY" | \
    curl -sS --config - -X POST "https://mcp.regenere.digital/mcp/fhir" \
      -H "Content-Type: application/json" \
      -H "Accept: application/json" \
      -H "MCP-Protocol-Version: 2025-03-26" \
      -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"fhir_get_capability_statement","arguments":{}}}'
  echo ""
fi

# Equivalente seguro para Windows PowerShell (lendo SecureString em memória):
# $sec = Read-Host -Prompt "REGENERE_MCP_KEY" -AsSecureString
# $token = [System.Net.NetworkCredential]::new("", $sec).Password
# Invoke-RestMethod -Method Post -Uri "https://mcp.regenere.digital/mcp/fhir" -Headers @{ Authorization = "Bearer $token"; "MCP-Protocol-Version" = "2025-03-26" } -ContentType "application/json" -Body '{"jsonrpc":"2.0","id":3,"method":"tools/list","params":{}}'
