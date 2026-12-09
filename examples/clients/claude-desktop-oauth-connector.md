> 🌐 [🏠 Português (BR)](../../README.md) · [🇺🇸 English](../../README.en.md) · [🇪🇸 Español](../../README.es.md) · [↩️ Fluxos Client](./README.md)

# Claude Desktop: Custom Connector Nativo (OAuth 2.1)

O fluxo oficial e único suportado para **Claude Desktop** é o **Custom Connector remoto nativo com OAuth 2.1**. Não utilize pontes npm sem versão fixada nem arquivos de configuração com segredos estáticos em texto claro.

## Passo a Passo

1. Abra o **Claude Desktop** e acesse **Settings** -> **Connectors**.
2. Clique em **+ Add custom connector**.
3. Informe o nome `Regenere.Digital` e a URL `https://mcp.regenere.digital/mcp/fhir`.
4. Clique em **Connect** e finalize o consentimento OAuth 2.1 em `https://ehr.regenere.digital/oauth/consent` (login clínico, escolha de 1 vínculo e aceite único `MCP-TERMS-2026-V2`).
5. Para acesso público científico anônimo, adicione opcionalmente `https://mcp.regenere.digital/mcp/public` sem autenticação.
