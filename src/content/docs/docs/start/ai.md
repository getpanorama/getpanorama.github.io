---
title: AI assistants (MCP)
description: Let Claude, Cursor and other MCP clients answer with Panorama's data and its attribution.
editUrl: false
---

Panorama includes a [Model Context Protocol](https://modelcontextprotocol.io) server. An assistant connected to it answers questions about countries, cities, names, exchange rates and the week's trends with real data instead of guessing. It runs locally, needs no API key and makes no network calls, and every answer carries the dataset version, the import date and the attribution to keep.

## Connect it

Claude Code:

```sh
claude mcp add panorama -- npx -y @getpanorama/data mcp
```

Claude Desktop, Cursor, VS Code and other clients take the same command in their MCP settings:

```json
{ "mcpServers": { "panorama": { "command": "npx", "args": ["-y", "@getpanorama/data", "mcp"] } } }
```

## Ask

- "Which countries use the euro, and what is each one called in Japanese?"
- "Which cities in São Paulo state have over a million people?"
- "What did Brazil read on Wikipedia last week, and how much was it in the news?"
- "How did the dollar move in reais in January?"

The [CLI and MCP reference](/docs/cli/#use-with-ai-assistants-mcp) lists every tool. Agents that read the docs can start from [llms.txt](/llms.txt) and the [guide for AI agents](/docs/agents/).
