"use client"; // HARNESS
// Doc: https://docs.copilotkit.ai/ag2/custom-look-and-feel/reasoning-messages ("Custom Content"), verbatim
import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2"; // ADDED: the snippet shows no imports

function CustomContent({
  isStreaming,
  hasContent,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  isStreaming?: boolean;
  hasContent?: boolean;
}) {
  if (!hasContent && !isStreaming) return null;

  return (
    <div className="px-4 pb-3 text-sm text-gray-500 font-mono" {...props}>
      {children}
      {isStreaming && <span className="animate-pulse ml-1">▊</span>}
    </div>
  );
}

const chat = ( // HARNESS: the doc's bare JSX expression, held in a const for the route below
<CopilotChat
  messageView={{
    reasoningMessage: { contentView: CustomContent },
  }}
/>
);

// ADDED: route + provider for the page's agent (backend/pages/reasoning/agent.py).
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="reasoning">
      <div style={{ height: "100vh" }}>{chat}</div>
    </CopilotKit>
  );
}
