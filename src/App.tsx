import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Notes from "@/pages/Notes";
import Feed from "@/pages/Feed";

const Note = lazy(() => import("@/pages/Note"));

function NoteRedirect() {
  const { slug = "" } = useParams();
  return <Navigate to={`/notes/${slug}`} replace />;
}

const hash = (id: string) => <Navigate to={{ pathname: "/", hash: id }} replace />;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/notes" element={<Notes />} />
        <Route
          path="/notes/:slug"
          element={
            <Suspense fallback={<p className="loading">Loading note…</p>}>
              <Note />
            </Suspense>
          }
        />

        <Route path="/work" element={hash("projects")} />
        <Route path="/about" element={hash("education")} />
        <Route path="/services" element={hash("projects")} />
        <Route path="/contact" element={hash("contact")} />
        <Route path="/academic" element={hash("education")} />
        <Route path="/academic/education" element={hash("education")} />
        <Route path="/academic/skills" element={hash("skills")} />
        <Route path="/academic/projects" element={hash("projects")} />
        <Route path="/freelance" element={<Navigate to="/" replace />} />
        <Route path="/freelance/work" element={hash("projects")} />
        <Route path="/freelance/services" element={hash("projects")} />
        <Route path="/freelance/contact" element={hash("contact")} />
        <Route path="/freelance/blog" element={<Navigate to="/notes" replace />} />
        <Route path="/freelance/blog/:slug" element={<NoteRedirect />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
