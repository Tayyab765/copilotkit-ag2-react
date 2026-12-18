// Doc: https://docs.copilotkit.ai/ag2/generative-ui/json-render ("Frontend" step 3, chat.tsx), verbatim
// inside an ADDED component (the page shows only the CopilotChat element).
"use client";

import {
  CopilotChat,
  CopilotChatAssistantMessage,
} from "@copilotkit/react-core/v2"; // ADDED: imports
import { JsonRenderAssistantMessage } from "./json-render-renderer"; // ADDED: import

export function Chat() {
  return (
    <CopilotChat
      agentId="json-render" // CHANGED: this page's AG2 agent (backend/pages/json_render/agent.py)
      className="h-full" // CHANGED: full-height layout
      messageView={{
        assistantMessage:
          JsonRenderAssistantMessage as unknown as typeof CopilotChatAssistantMessage,
      }}
    />
  );
}
