"use client"; // HARNESS
// Doc: https://docs.copilotkit.ai/ag2/custom-look-and-feel/reasoning-messages ("Render-Prop Children"), verbatim
import {
  CopilotChatReasoningMessage,
} from "@copilotkit/react-core/v2";
import { CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function MyReasoningLayout(props: React.ComponentProps<typeof CopilotChatReasoningMessage>) {
  return (
    <CopilotChatReasoningMessage {...props}>
      {({ header, toggle }) => (
        <div className="rounded-lg border bg-yellow-50 my-2">
          {header}
          {toggle}
        </div>
      )}
    </CopilotChatReasoningMessage>
  );
}

const chat = ( // HARNESS: the doc's bare JSX expression, held in a const for the route below
<CopilotChat
  messageView={{
    reasoningMessage: MyReasoningLayout as typeof CopilotChatReasoningMessage,
  }}
/>
);

// ADDED: route + provider for the page's agent (backend/pages/reasoning/agent.py).
import { CopilotKit } from "@copilotkit/react-core/v2";
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="reasoning">
      <div style={{ height: "100vh" }}>{chat}</div>
    </CopilotKit>
  );
}
