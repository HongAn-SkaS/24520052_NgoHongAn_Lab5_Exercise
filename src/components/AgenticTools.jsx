import { useEffect } from 'react';
import { Search, ShieldAlert } from 'lucide-react'; // React 9 Refactor: Dùng lucide-react

export function AgenticTools() {
  useEffect(() => {
    // Kiểm tra xem trình duyệt/extension có hỗ trợ WebMCP không
    if (!navigator.modelContext) {
      console.warn('WebMCP not supported in this browser.');
      return;
    }

    // EX 3.1: Read-Only Tool
    navigator.modelContext.registerTool({
      name: 'searchEvidenceClips',
      description: 'Search for evidence clips by title or player tag',
      readOnlyHint: true, // Bắt buộc cho tool chỉ đọc
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search term' },
        },
        required: ['query'],
      },
      execute: async ({ query }) => {
        // Giả lập việc đọc state (Không gọi API làm thay đổi dữ liệu)
        const mockClips = [
          { id: '1', title: 'Handcam POV Himass' },
          { id: '2', title: 'TanVuu Telemetry' },
        ];
        return mockClips.filter((c) =>
          c.title.toLowerCase().includes(query.toLowerCase())
        );
      },
    });

    // EX 3.2: Mutating Tool với Human-in-the-Loop
    navigator.modelContext.registerTool({
      name: 'submitEndorsement',
      description: 'Endorse a specific evidence clip',
      readOnlyHint: false, // Bắt buộc cho tool làm thay đổi dữ liệu
      inputSchema: {
        type: 'object',
        properties: {
          clipId: { type: 'string', description: 'ID of the clip to endorse' },
        },
        required: ['clipId'],
      },
      execute: async ({ clipId }) => {
        try {
          // BẮT BUỘC: Xin phép người dùng trước khi thực hiện (Chống Prompt Injection)
          const userConsent = await client.requestUserInteraction({
            title: 'AI Agent Request',
            message: `Do you allow the AI to endorse clip ${clipId}?`,
          });

          if (!userConsent) {
            return { status: 'cancelled', reason: 'User denied consent' };
          }

          // Nếu đồng ý, mới gọi API
          await fetch(`/api/v2/reels/${clipId}/endorse`, { method: 'PATCH' });
          return { status: 'success', message: `Clip ${clipId} endorsed!` };
        } catch (error) {
          return { status: 'error', message: error.message };
        }
      },
    });

    // RULE 6: EFFECT CLEANUP (Bắt buộc để tránh rò rỉ bộ nhớ)
    return () => {
      navigator.modelContext.unregisterTool('searchEvidenceClips');
      navigator.modelContext.unregisterTool('submitEndorsement');
    };
  }, []);

  return (
    <section aria-label="Agentic Web Tools" style={{ padding: '1rem', border: '1px dashed #666' }}>
      <header>
        <h2>WebMCP Tools Registered</h2>
      </header>
      <p>Browser AI Agents can now discover and use these tools.</p>
      <ul>
        <li><Search size={16} /> Read-Only: <code>searchEvidenceClips</code></li>
        <li><ShieldAlert size={16} /> Mutating: <code>submitEndorsement</code> (Requires Consent)</li>
      </ul>
    </section>
  );
}