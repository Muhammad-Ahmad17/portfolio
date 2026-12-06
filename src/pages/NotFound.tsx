import { Link } from "react-router-dom";
import { Shell } from "@/components/Shell";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found — Muhammad Ahmad");

  return (
    <Shell>
      <h1>Page not found</h1>
      <p>That address is not on this site.</p>
      <p>
        <Link to="/">Back to the homepage</Link>
      </p>
    </Shell>
  );
}
