import { useEffect, useMemo, useState } from "react";
import { RepositoryCard } from "./components/RepositoryCard";
import { fetchRepositories, type Repository } from "./lib/github";

const MIN_PAGE = 1;
const MAX_REQUIRED_PAGE = 3;

type LoadState = "idle" | "loading" | "success" | "error";

export function App() {
  const [page, setPage] = useState(MIN_PAGE);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [state, setState] = useState<LoadState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState("loading");
    setError(null);

    fetchRepositories(page, controller.signal)
      .then((data) => {
        setRepositories(data);
        setState("success");
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Unable to load repositories");
        setState("error");
      });

    return () => controller.abort();
  }, [page, reloadKey]);

  const rangeLabel = useMemo(() => {
    const start = (page - 1) * 10 + 1;
    const end = start + repositories.length - 1;
    return repositories.length ? `Showing ${start}-${end}` : "No repositories loaded";
  }, [page, repositories.length]);

  return (
    <main className="page-shell">
      <section className="repo-header" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">GitHub organization repositories</p>
          <h1 id="page-title">github</h1>
          <p className="intro">
            Browse public repositories from the GitHub organization, sorted by name and loaded
            directly from the GitHub REST API.
          </p>
        </div>
        <div className="page-summary" aria-live="polite">
          <strong>{rangeLabel}</strong>
          <span>Page {page}</span>
        </div>
      </section>

      <section className="repo-toolbar" aria-label="Repository pagination">
        <button type="button" onClick={() => setPage((current) => current - 1)} disabled={page === MIN_PAGE || state === "loading"}>
          Previous
        </button>
        <span aria-live="polite">Page {page} of at least {MAX_REQUIRED_PAGE}</span>
        <button type="button" onClick={() => setPage((current) => current + 1)} disabled={state === "loading"}>
          Next
        </button>
      </section>

      {state === "loading" && <RepoSkeleton />}

      {state === "error" && (
        <div className="notice" role="alert">
          <strong>Repositories could not be loaded.</strong>
          <span>{error}</span>
          <button type="button" onClick={() => setReloadKey((current) => current + 1)}>
            Retry
          </button>
        </div>
      )}

      {state === "success" && repositories.length === 0 && (
        <div className="notice">
          <strong>No repositories found.</strong>
          <span>GitHub returned an empty page for this request.</span>
        </div>
      )}

      {state === "success" && repositories.length > 0 && (
        <ul className="repo-grid" aria-label="GitHub repositories">
          {repositories.map((repository) => (
            <RepositoryCard key={repository.id} repository={repository} />
          ))}
        </ul>
      )}
    </main>
  );
}

function RepoSkeleton() {
  return (
    <div className="repo-grid" aria-label="Loading repositories">
      {Array.from({ length: 10 }, (_, index) => (
        <div className="repo-card repo-card--loading" key={index}>
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
