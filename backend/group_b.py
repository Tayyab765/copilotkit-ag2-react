# CHANGED: group B (generative UI) page agents on port 8173. See harness_serve.py.
from fastapi import FastAPI

from harness_serve import mount, serve

app = FastAPI()

serve(app, "group_b", "/tool-based", "src.agents.chart_agent", "chart_stream")  # Components as Tools
serve(app, "group_b", "/tool-rendering", "src.agents.agent", "stream")  # Tool Call Rendering
mount(app, "group_b", "/a2ui", "pages.a2ui.server", "app")  # A2UI: A2UIServer, AG-UI endpoint at POST /
mount(app, "group_b", "/declarative-gen-ui", "pages.a2ui_dynamic.agent", "app")  # Dynamic Schema A2UI
serve(app, "group_b", "/json-render", "pages.json_render.agent", "stream")  # ADDED: JSON Render (page gives no AG2 agent)
serve(app, "group_b", "/hashbrown", "pages.hashbrown.agent", "stream")  # ADDED: Hashbrown (page gives no AG2 agent)
# Code-tab agents, mounted at the paths the Code-tab routes call (`${AGENT_URL}/<path>/`):
serve(app, "group_b", "/headless-complete/", "stand_in", "stream")  # ADDED: headless-complete shares the MCP Apps runtime; stand-in agent
mount(app, "group_b", "/a2ui-fixed-schema", "src.agents.a2ui_fixed", "a2ui_fixed_app")
mount(app, "group_b", "/mcp-apps", "src.agents.mcp_apps_agent", "mcp_apps_app")
mount(app, "group_b", "/open-gen-ui", "src.agents.open_gen_ui_agent", "open_gen_ui_app")
mount(app, "group_b", "/open-gen-ui-advanced", "src.agents.open_gen_ui_advanced_agent", "open_gen_ui_advanced_app")
