import { useState } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { useAllSiteContent } from "../../hooks/useSiteContent";

export default function AdminContent() {
  const { blocks, loading, updateBlock } = useAllSiteContent();
  const [savingId, setSavingId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, { heading: string; body: string }>>({});

  function getDraft(id: string, heading: string | null, body: string | null) {
    return drafts[id] ?? { heading: heading ?? "", body: body ?? "" };
  }

  async function handleSave(id: string) {
    const draft = drafts[id];
    if (!draft) return;
    setSavingId(id);
    await updateBlock(id, draft.heading, draft.body);
    setSavingId(null);
  }

  return (
    <AdminLayout>
      <p className="spec-label mb-2">Copy</p>
      <h1 className="mb-8 text-2xl text-offwhite">Site Content</h1>

      {loading && <p className="text-sm text-silver">Loading…</p>}

      <div className="space-y-6">
        {blocks.map((block) => {
          const draft = getDraft(block.id, block.heading, block.body);
          return (
            <div key={block.id} className="border border-line bg-steel p-6">
              <p className="spec-label mb-4">{block.id.replace("_", " ")}</p>

              <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                Heading
              </label>
              <input
                value={draft.heading}
                onChange={(e) =>
                  setDrafts({ ...drafts, [block.id]: { ...draft, heading: e.target.value } })
                }
                className="mb-4 w-full border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
              />

              <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-silver">
                Body
              </label>
              <textarea
                rows={3}
                value={draft.body}
                onChange={(e) =>
                  setDrafts({ ...drafts, [block.id]: { ...draft, body: e.target.value } })
                }
                className="mb-4 w-full resize-none border border-line bg-void px-4 py-3 text-sm text-offwhite outline-none focus:border-hydraulic"
              />

              <button
                onClick={() => handleSave(block.id)}
                disabled={savingId === block.id}
                className="btn-primary text-sm"
              >
                {savingId === block.id ? "Saving…" : "Save"}
              </button>
            </div>
          );
        })}
      </div>
    </AdminLayout>
  );
}
