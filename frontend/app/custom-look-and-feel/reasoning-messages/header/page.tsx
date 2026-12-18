"use client"; // HARNESS
// Doc: https://docs.copilotkit.ai/ag2/custom-look-and-feel/reasoning-messages ("Custom Header"), verbatim
import { CopilotChat } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

function CustomHeader({
  isOpen,
  label,
  hasContent,
  isStreaming,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isOpen?: boolean;
  label?: string;
  hasContent?: boolean;
  isStreaming?: boolean;
}) {
  return (
    <button
      className="flex w-full items-center gap-2 px-3 py-2 text-sm font-medium"
      {...props}
    >
      {isStreaming ? "🧠" : "💡"}
      <span>{label}</span>
      {hasContent && (
        <span className="ml-auto text-xs">{isOpen ? "Hide" : "Show"}</span>
      )}
    </button>
  );
}

const chat = ( // HARNESS: the doc's bare JSX expression, held in a const for the route below
<CopilotChat
  messageView={{
    reasoningMessage: { header: CustomHeader },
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
