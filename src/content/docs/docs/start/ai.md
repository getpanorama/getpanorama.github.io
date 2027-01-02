---
title: AI assistants (MCP)
description: Let Claude, Cursor and other MCP clients answer with Panorama's data and its attribution.
editUrl: false
---

Connect Panorama to your AI assistant and it answers with real data, plus the credit to keep, instead of guessing. It runs on your computer: no API key, no internet needed. It uses [MCP](https://modelcontextprotocol.io) (a standard way to plug tools into assistants).

Works with Claude Desktop, Claude Code, Cursor and VS Code. Not with ChatGPT, which only connects to online servers.

**Just one question?** Skip setup: download a spreadsheet from the [latest release](https://github.com/getpanorama/panorama/releases/latest), attach it to the chat, and ask the assistant to credit the `fonte` column.

## 1. Install Node.js

Get the LTS installer from [nodejs.org](https://nodejs.org) (version 18.20 or newer). On macOS use this installer, not Homebrew or nvm, or Claude Desktop may not find it.

## 2. Connect

**Claude Desktop:** open *Settings > Developer > Edit Config*, paste this (or add the `panorama` entry to an existing `mcpServers`), save, then fully quit and reopen the app (on macOS, *Claude > Quit*).

```json
{ "mcpServers": { "panorama": { "command": "npx", "args": ["-y", "@getpanorama/data", "mcp"] } } }
```

**Claude Code:**

```sh
claude mcp add panorama -- npx -y @getpanorama/data mcp
```

**Cursor, VS Code and others:** the same JSON, in their MCP settings.

The first start downloads about 33 MB, so give it a minute.

## 3. Check

Ask "Using Panorama, what were the most read articles on the Portuguese Wikipedia last week?". You should see a `get_trends` tool call before the answer. No tool call means it is not connected.

## If it fails

- **"Server disconnected" or `spawn npx ENOENT`:** Node.js is missing. Install it and restart the app. On Windows, if it still fails, use `"command": "cmd"` and `"args": ["/c", "npx", "-y", "@getpanorama/data", "mcp"]`.
- **"Panorama needs Node.js 18.20 or later":** update Node.js.
- Claude Desktop logs: *Settings > Developer*, next to the server name.

## Try asking

- "Quais estados usam o DDD 61?"
- "Quanto estava o dólar no Natal de 2026?"
- "Which countries use the euro, and what is each called in Japanese?"
- "Quais estados fazem divisa com Mato Grosso, e em quais biomas ele está?"

The data are a snapshot: "last week" and "the latest rate" mean as of the installed version, not today. Every tool is listed in the [CLI and MCP reference](/docs/cli/#use-with-ai-assistants-mcp). For agents: [llms.txt](/llms.txt) and the [guide for AI agents](/docs/agents/).
