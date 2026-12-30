---
title: AI assistants (MCP)
description: Let Claude, Cursor and other MCP clients answer with Panorama's data and its attribution.
editUrl: false
---

Panorama includes a [Model Context Protocol](https://modelcontextprotocol.io) server. An assistant connected to it answers questions about countries, states and their facts (capitals, neighbors, population, Brazil's biomes), cities, names, exchange rates and the week's trends with real data instead of guessing. It runs on your computer, needs no API key and makes no network calls, and every answer carries the dataset version, the import date and a `cite` line with the credit to keep.

It works with assistants that run local MCP servers: Claude Desktop, Claude Code, Cursor and VS Code. ChatGPT connects only to MCP servers on the internet, so it cannot use this one.

**No setup needed for a one-off question:** download a spreadsheet from the [latest release](https://github.com/getpanorama/panorama/releases/latest) (for example `paises-e-territorios.csv`) and attach it to the chat in ChatGPT, Claude or Gemini. Ask it to answer from the file and to credit the sources in the `fonte` column. The steps below are for an assistant that looks the data up by itself, every time.

## Before you start: install Node.js

The server runs on Node.js 18.20 or newer. Download the LTS installer from [nodejs.org](https://nodejs.org) (`.msi` on Windows, `.pkg` on macOS) and run it. The official installer matters on macOS: apps such as Claude Desktop may not see a Node.js installed with Homebrew or nvm.

## Claude Desktop

1. Open Claude Desktop's *Settings > Developer* and click *Edit Config*. This opens `claude_desktop_config.json` (on Windows in `%APPDATA%\Claude\`, on macOS in `~/Library/Application Support/Claude/`).
2. Paste this, or, if the file already has an `mcpServers` section, add the `panorama` entry inside it:

   ```json
   { "mcpServers": { "panorama": { "command": "npx", "args": ["-y", "@getpanorama/data", "mcp"] } } }
   ```

3. Save the file and quit Claude Desktop completely (on macOS from the menu bar, *Claude > Quit*; closing the window is not enough), then open it again.

The first start downloads the package (about 33 MB) once, so give it a minute.

## Claude Code, Cursor and VS Code

Claude Code:

```sh
claude mcp add panorama -- npx -y @getpanorama/data mcp
```

Cursor, VS Code and other clients take the same JSON as Claude Desktop in their MCP settings.

## Check that it works

Ask something only Panorama can answer, such as "Using Panorama, what were the most read articles on the Portuguese Wikipedia last week?". A tool call named `get_trends` should appear before the answer. If the assistant answers without a tool call, the server is not connected.

## When it does not connect

- **"Server disconnected" or `spawn npx ENOENT`:** Node.js is not installed, or the app cannot find it. Install it from nodejs.org and restart the app. On Windows, if it still fails, use `"command": "cmd"` and `"args": ["/c", "npx", "-y", "@getpanorama/data", "mcp"]`.
- **"Panorama needs Node.js 18.20 or later":** your Node.js is too old. Install the current LTS.
- Claude Desktop's logs are in *Settings > Developer*, next to the server's name.

## Ask

- "Quais estados usam o DDD 61?"
- "Quanto estava o dólar no Natal de 2025?"
- "Which countries use the euro, and what is each one called in Japanese?"
- "Which cities in São Paulo state have over a million people?"
- "Quais estados fazem divisa com Mato Grosso, e em quais biomas ele está?"
- "What did Brazil read on Wikipedia last week, and how much was it in the news?"

Answers are compact JSON, and long lists come in pages (50 countries or 60 states at a time); the assistant asks for the next page when it needs it. The data are a dated snapshot: "last week" is the latest week in the installed version, and the newest exchange rate is the last business day before that release, not today's.

The [CLI and MCP reference](/docs/cli/#use-with-ai-assistants-mcp) lists every tool. Agents that read the docs can start from [llms.txt](/llms.txt) and the [guide for AI agents](/docs/agents/).
