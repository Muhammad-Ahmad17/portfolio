import { NotesList } from "@/components/NotesList";
import { Shell } from "@/components/Shell";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Notes() {
  usePageTitle("Notes — Muhammad Ahmad");

  return (
    <Shell>
      <h1>Notes</h1>
      <p className="role">Short write-ups already published on this site.</p>
      <NotesList />
    </Shell>
  );
}
