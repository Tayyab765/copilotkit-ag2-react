# Doc: shared-state. The page's two agent.py blocks, verbatim, in one file:
# "Keep the state in conversation variables" and "Send intermediate snapshots from long tools".
from typing import Annotated

from fastapi import FastAPI, Header
from fastapi.responses import StreamingResponse
from pydantic import Field

from ag2 import Agent, Context, tool
from ag2.ag_ui import AGUIStream, RunAgentInput
from ag2.config import OpenAIResponsesConfig

from ag_ui.core import StateSnapshotEvent

from ag2 import Context, tool
from ag2.ag_ui import AGUIEvent

@tool
async def long_running_task(context: Context) -> str:
    """A long task that streams state updates as it progresses."""
    for step in range(3):
        context.variables["progress"] = step
        await context.send(
            AGUIEvent(StateSnapshotEvent(snapshot=dict(context.variables)))
        )
    return "Done"

@tool
def set_language(
    language: Annotated[str, Field(description="language such as english or spanish")],
    context: Context,
) -> str:
    """Update the language in shared state."""
    context.variables["language"] = language.lower()
    return f"Language set to {language}"

agent = Agent(
    name="assistant",
    prompt=(
        "You are a helpful assistant for tracking language. "
        "Always respond in the current language."
    ),
    config=OpenAIResponsesConfig(model="gpt-6-luna"),
    tools=[set_language, long_running_task],  # CHANGED: long_running_task registered (the page never adds it to an agent)
)

stream = AGUIStream(agent)
app = FastAPI()

@app.post("/chat")
async def run_agent(
    message: RunAgentInput,
    accept: str | None = Header(None),
) -> StreamingResponse:
    return StreamingResponse(
        stream.dispatch(message, accept=accept),
        media_type=accept or "text/event-stream",
    )
