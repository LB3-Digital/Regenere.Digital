// OpenAI Responses API + Regenere MCP Server (Streamable HTTP)
// Pin package versions in your project package.json before running.
// Set OPENAI_API_KEY (and REGENERE_MCP_KEY if connecting to /mcp/fhir) in environment.

import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const useClinicalEndpoint = Boolean(process.env.REGENERE_MCP_KEY);

const mcpTool = useClinicalEndpoint
  ? {
      type: 'mcp',
      server_label: 'regenere_pep',
      server_url: 'https://mcp.regenere.digital/mcp/fhir',
      headers: {
        Authorization: `Bearer ${process.env.REGENERE_MCP_KEY}`,
      },
      require_approval: 'always',
    }
  : {
      type: 'mcp',
      server_label: 'regenere_scientific_public',
      server_url: 'https://mcp.regenere.digital/mcp/public',
      require_approval: 'always',
    };

const response = await client.responses.create({
  model: 'gpt-5',
  input: useClinicalEndpoint
    ? 'Consulte fhir_get_capability_statement para verificar capacidades ativas (exemplo fictício).'
    : 'Busque evidências científicas com DOI sobre WHO-5 e FICA usando o servidor MCP público do Regenere.',
  tools: [mcpTool],
});

console.log(response.output_text);
