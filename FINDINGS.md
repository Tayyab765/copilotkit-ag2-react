# Findings: CopilotKit docs, AG2 + React

Open doc defects for https://docs.copilotkit.ai/ag2 (React pages), found by following each page verbatim in this harness.

Stack: `@copilotkit/react-core` 1.90.0, `@copilotkit/runtime` 1.90.0, `@ag-ui/client` 1.0.5, Next.js 16.4.5, React 19.3.0 · `ag2` 1.4.0 (`ag2[a2ui,ag-ui,openai]`), `ag-ui-protocol` 1.0.0, FastAPI 0.165.0, uvicorn 0.55.0 · Node 26.7.0, npm 12.0.2, Python 3.13.15 · Microsoft Windows 11 Pro · docs snapshot 2026-11-30. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`). Agents run the doc's own model id, `gpt-6-luna`.

## Dev blockers

### [Shared State](https://docs.copilotkit.ai/ag2/shared-state)

**#19** The page's UI code and its AG2 agent are two different demos: the agent never sees the preferences the UI writes, and it has no way to write the notes the UI shows.
- **Doc:** the `page.tsx` and `notes-card.tsx` snippets say "On the agent's next turn, `PreferencesInjectorMiddleware` reads this back out of state and adds it to the system prompt — so the UI's writes visibly steer the model" and "The agent writes here via its `set_notes` tool". The page's only AG2 agent (`agent.py`) has one tool, `set_language`, and neither of those; `AGUIStream` puts the state in `context.variables`, which the model is not shown.
- **Result:** no error is shown. With the name set to `Sara` in the UI, "What is my name? Also add a note that I love hiking." gets "I don't know your name yet", and the Agent Scratch pad stays empty (two probes, the same each time). Making it work needs a notes tool and a prompt that reads the preferences, both guesswork.
- **Works on the same page:** the `setState` + `runAgent` language snippet, `set_language` updating `agent.state.language`, and the `long_running_task` snapshots.

## Minor notes

- **#1** Quickstart: the ag2-samples backend (`backend/__main__.py`, port 8000), its UI (`next dev --port 3000`) and the UI's runtime route (`http://localhost:8000/weather`) hardcode their ports with no override. Checked by hand on other ports: sign-in and a weather question work.
- **#2** Quickstart, "Connect your own AG2 agent": the page shows no runtime file, no frontend and no agent id for `new HttpAgent({ url: "http://localhost:8000/chat" })` (it links the Copilot Runtime page).
- **#3** Frontend Tools / Components as Tools: `chart_agent.py` is shown with the agent block first and `SYSTEM_PROMPT` in a later block; on Frontend Tools the prompt names `render_bar_chart` while the page's tool is `change_background`.
- **#4** Tool Call Rendering: the page's `src/agents/agent.py` block stops after `get_weather`; the full file is in the Code tab, but it imports a `tools` package whose `__init__` and `types` (`WeatherResult`, `Flight`) are never shown, plus `._header_forwarding`, `._loop_cap` and `._request_context`, and needs `python-dotenv` (no install step).
- **#5** `._loop_cap` (`loop_cap`) is imported by the Code-tab agents of Fixed Schema A2UI, MCP Apps, Open Generative UI and Sub-agents but never shown; Sub-agents also imports `._state.publish_state`.
- **#6** Dynamic Schema A2UI: the `page.tsx` excerpt stops after `</CopilotKit>`; the page shows no runtime for its default path; the Code tab's AG2 agent imports `_shared.a2ui_sales` and `tools` (never shown); the "A2UI agent tool" block is LangGraph (`ag_ui_langgraph.get_a2ui_tools`) on the AG2 page.
- **#7** MCP Apps: the runtime's default MCP server (`${AGENT_URL}/mcp-apps-server/mcp/`, an AG2 `MCPServer`) is never shown; the page's own Excalidraw example server is used through `MCP_SERVER_URL`.
- **#8** HITL Overview: `agent.py`'s prompt names the frontend tool `offerOptions`, the page's demo registers `book_call`; the interrupt step shows `tools.py` but no agent for `save_favorite_city`, and its `Page()` ends in `// ...`.
- **#9** Governed Action Approval UI: the only agent shown is LangGraph Python (interrupt path); no page or provider is shown.
- **#10** Dead links: `/ag2/human-in-the-loop/useInterrupt` (Governed actions), `/ag2/shared-state/streaming` (Shared State, Render agent state, Agent Read-Only Context, Sub-agents), and the HITL Overview's `/human-in-the-loop/useInterrupt` and `/human-in-the-loop/headless`.
- **#11** Reasoning: "Not available for AG2 yet" (no AG2 code to test).
- **#12** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them. Threads Drawer: the Intelligence runtime setup is never shown.
- **#13** Shared code gaps on frontend-only pages (same snippets on every framework): Chat controls `analytics`, WebMCP `searchOrders`, Adopt from A2UI `Airport` / `Arrow`, Surfaces `Product` / `ProductRow`, State and actions `Cart`, Markdown `.my-link` / `.my-heading` styles, Slots placeholder components are never defined.
- **#14** Next.js logs `require('node:crypto').randomUUID()` "unstable value in a Client Component" from `CopilotKitProvider` on every route.
- **#16** Open, close, and feedback: `<CopilotSidebar defaultOpen={false} />` does not stay closed: the sidebar renders closed, then opens itself about 1 s after load (two probes, `@copilotkit/react-core` 1.93.0). The page's controlled `open` / `onOpenChange` keeps it closed, and the open/close buttons and thumbs feedback work.
- **#17** JSON Render / Hashbrown: "Not available for AG2 yet"; the frontend excerpts are framework-neutral and work, but `catalog.ts`, `registry.tsx`, `parseSpec`, `HashBrownDashboard`, the UI kit and an AG2 agent are never shown (all `ADDED:`; the agents are quickstart-pattern AG2 agents prompted for the documented output).
- **#18** Reasoning Messages: "Not available for AG2 yet", and no AG2 agent is shown; the frontend snippets work with a quickstart-pattern AG2 agent given the page's own hint `reasoning: { effort: "high", summary: "auto" }` (`ADDED:`; AG2 sends the summary in one piece, so the label reads "Thought for a few seconds"). The default sample and the "Fully Custom" `ReasoningBlock` code are never shown; Custom Content has no imports; Custom Header spreads the documented `elapsedSeconds` onto `<button>` (React unknown-prop warning).
- **#20** Shared State: `long_running_task` is never added to an agent's `tools`; the `page.tsx` excerpts use `Preferences`, `RWAgentState`, `notes`, `newLanguage` and `NotesCardProps`, and `notes-card.tsx` uses `Card` / `Button`, without defining or importing them (`ADDED:`).

## Build-only

- **#15** `tsc`: the A2UI catalog `definitions.ts` (Dynamic and Fixed Schema) fail against the catalog's Zod types; `ToolMessage` is not exported by `@copilotkit/shared` (Headless UI); the Governed actions `useInterrupt` render type and `z.record` arity; `SampleAudioButtonProps` undefined (Voice); the HITL interrupt `Page()` returns nothing.
