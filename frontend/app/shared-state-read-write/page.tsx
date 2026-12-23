"use client"; // ADDED: the page shows only excerpts of page.tsx; imports, types and the layout are not in the doc.

import { useState } from "react";
import {
  CopilotKit,
  CopilotSidebar,
  useAgent,
  UseAgentUpdate,
  useCopilotKit,
} from "@copilotkit/react-core/v2";

import { NotesCard } from "./notes-card";
import { PreferencesCard, Preferences } from "./preferences-card"; // ADDED: helper, not in the doc

// ADDED: default values and the state type the snippets use without defining.
const INITIAL_PREFERENCES: Preferences = {
  name: "",
  tone: "casual",
  interests: [],
};
interface RWAgentState {
  preferences: Preferences;
  notes: string[];
}

export default function Page() {
  // CHANGED: provider wiring, with the agent id the doc's useAgent snippet names.
  return (
    <CopilotKit runtimeUrl="/api/copilotkit" agent="shared-state-read-write">
      <SharedState />
    </CopilotKit>
  );
}

function SharedState() {
  // Doc: "Reading agent state" page.tsx, verbatim.
  // Subscribe the component to agent state changes. Any time the agent
  // mutates its state (e.g. via its `set_notes` tool) this hook fires,
  // we re-render, and the sidebar panels reflect the new values.
  const { agent } = useAgent({
    agentId: "shared-state-read-write",
    updates: [UseAgentUpdate.OnStateChanged],
  });

  // ADDED: the snippets below read `notes` and `preferences` without defining them.
  const agentState = agent.state as RWAgentState | undefined;
  const preferences = agentState?.preferences ?? INITIAL_PREFERENCES;
  const notes = agentState?.notes ?? [];

  // Doc: "Writing agent state" page.tsx, verbatim.
  // WRITE: every edit in the sidebar goes straight into agent state.
  // On the agent's next turn, `PreferencesInjectorMiddleware` reads this
  // back out of state and adds it to the system prompt — so the UI's
  // writes visibly steer the model.
  const handlePreferencesChange = (next: Preferences) => {
    agent.setState({
      preferences: next,
      notes, // preserve what the agent has written
    } as RWAgentState);
  };

  // Doc: "Writing agent state", run the agent right away, verbatim (in an ADDED function).
  const { copilotkit } = useCopilotKit();
  const updateLanguage = async (newLanguage: string) => {
    agent.setState({ language: newLanguage });
    agent.addMessage({
      id: crypto.randomUUID(),
      role: "user",
      content: `the language has been updated to ${newLanguage}`,
    });
    await copilotkit.runAgent({ agent });
  };

  // ADDED: layout, a language field for the snippet above, and the raw agent state.
  const [language, setLanguage] = useState("spanish");
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex gap-2">
        <input
          data-testid="language-input"
          className="rounded border px-2 py-1"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        />
        <button
          data-testid="language-update"
          className="rounded border px-3 py-1"
          onClick={() => updateLanguage(language)}
        >
          Update language
        </button>
      </div>
      <pre data-testid="agent-state" className="rounded border p-3 text-xs">
        {JSON.stringify(agent.state, null, 2)}
      </pre>
      <PreferencesCard value={preferences} onChange={handlePreferencesChange} />
      <NotesCard
        notes={notes}
        onClear={() => agent.setState({ preferences, notes: [] })}
      />
      <CopilotSidebar agentId="shared-state-read-write" defaultOpen={true} />
    </main>
  );
}
