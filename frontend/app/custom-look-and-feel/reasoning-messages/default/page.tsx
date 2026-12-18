// Doc: https://docs.copilotkit.ai/ag2/custom-look-and-feel/reasoning-messages ("Default Behavior"):
// "Connect your agent to CopilotKit. You do not need extra props or configuration". The page's sample
// is "Not available for AG2 yet" (no code shown).
"use client"; // HARNESS
import { CopilotKit, CopilotChat } from "@copilotkit/react-core/v2";

// ADDED: route + provider for the page's agent (backend/pages/reasoning/agent.py).
export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="reasoning">
      <div style={{ height: "100vh" }}>
        <CopilotChat />
      </div>
    </CopilotKit>
  );
}
