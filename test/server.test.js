const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { Client } = require('@modelcontextprotocol/sdk/client/index.js');
const { StdioClientTransport } = require('@modelcontextprotocol/sdk/client/stdio.js');
const pkg = require('../package.json');

// Starts the real server over stdio, the way an MCP client does.
// Listing tools does not call aicommit, so the test runs without it installed.
test('server starts over stdio and lists its tools', async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [path.join(__dirname, '..', 'index.js')],
    stderr: 'ignore'
  });
  const client = new Client({ name: 'aicommit-mcp-test', version: '0.0.0' });
  await client.connect(transport);

  try {
    assert.equal(client.getServerVersion().version, pkg.version);

    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(t => t.name).sort(), [
      'execute_aicommit',
      'generate_commit_message',
      'get_git_status',
      'list_aicommit_providers'
    ]);

    const generate = tools.find(t => t.name === 'generate_commit_message');
    assert.deepEqual(Object.keys(generate.inputSchema.properties).sort(), ['max_tokens', 'staged_only', 'verbose']);
  } finally {
    await client.close();
  }
});
