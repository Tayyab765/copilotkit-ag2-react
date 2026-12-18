# ADDED: the Reasoning Messages page (custom-look-and-feel/reasoning-messages) says "Not available for AG2
# yet" and gives no agent: its frontend snippets only need an agent that streams reasoning. An AG2 agent
# built the way the quickstart's run_ag_ui.py builds one (same model, AGUIStream), with the option the page
# itself names when no card appears: "ask for a reasoning summary in the model options, for example
# `reasoning: { effort: "high", summary: "auto" }`".
from ag2 import Agent
from ag2.ag_ui import AGUIStream
from ag2.config import OpenAIResponsesConfig

agent = Agent(
    name="reasoning",
    prompt="You are a helpful assistant.",
    config=OpenAIResponsesConfig(
        model="gpt-6-luna",
        reasoning={"effort": "high", "summary": "auto"},  # ADDED: the page's own hint
    ),
)

stream = AGUIStream(agent)
