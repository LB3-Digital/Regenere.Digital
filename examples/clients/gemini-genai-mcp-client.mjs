// Google GenAI SDK + Official MCP SDK (Streamable HTTP Client)
// Pin @modelcontextprotocol/sdk and @google/genai versions in your package.json.
// Never pass credentials in CLI arguments; load REGENERE_MCP_KEY strictly from process.env.

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const isClinical = Boolean(process.env.REGENERE_MCP_KEY);
const endpointUrl = new URL(isClinical ? 'https://mcp.regenere.digital/mcp/fhir' : 'https://mcp.regenere.digital/mcp/public');

const requestInit = isClinical
  ? {
      headers: {
        Authorization: `Bearer ${process.env.REGENERE_MCP_KEY}`,
      },
    }
  : undefined;

const transport = new StreamableHTTPClientTransport(endpointUrl, { requestInit });
const mcpClient = new Client({ name: 'regenere-genai-example', version: '1.0.0' });

await mcpClient.connect(transport);
const { tools } = await mcpClient.listTools();
console.log(`Connected to ${endpointUrl.href}. Discovered ${tools.length} tools.`);

if (!isClinical) {
  const result = await mcpClient.callTool({
    name: 'query_pub_regenere_scientific_evidence',
    arguments: {
      query: 'WHO-5 and FICA spiritual well-being HL7 FHIR R4 mapping',
      top_k: 3,
    },
  });
  console.log(JSON.stringify(result, null, 2));
}

await mcpClient.close();
