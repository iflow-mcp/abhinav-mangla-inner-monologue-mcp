#!/usr/bin/env node

import { InnerMonologueServer } from './server';

async function main() {
  const server = new InnerMonologueServer();
  await server.run();
}

  main().catch(error => {
    console.error('Error starting Inner Monologue MCP server:', error);
    process.exit(1);
  });
