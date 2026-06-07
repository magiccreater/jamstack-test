import type { Repository } from "../lib/github";

type RepositoryCardProps = {
  repository: Repository;
};

const dateFormatter = new Intl.DateTimeFormat("en-NZ", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function RepositoryCard({ repository }: RepositoryCardProps) {
  return (
    <li className="repo-card">
      <div className="repo-card__header">
        <a href={repository.htmlUrl} className="repo-card__name">
          {repository.name}
        </a>
        <span className="repo-card__visibility">{repository.visibility}</span>
      </div>

      <p className="repo-card__description">
        {repository.description || "No description has been provided for this repository."}
      </p>

      <dl className="repo-card__meta" aria-label={`${repository.name} repository metadata`}>
        {repository.language && (
          <div>
            <dt>Language</dt>
            <dd>
              <span className="language-dot" aria-hidden="true" />
              {repository.language}
            </dd>
          </div>
        )}
        <div>
          <dt>Stars</dt>
          <dd>{repository.stargazersCount.toLocaleString()}</dd>
        </div>
        <div>
          <dt>Forks</dt>
          <dd>{repository.forksCount.toLocaleString()}</dd>
        </div>
        <div>
          <dt>Updated</dt>
          <dd>{dateFormatter.format(new Date(repository.updatedAt))}</dd>
        </div>
      </dl>

      {repository.archived && <span className="repo-card__archive">Archived</span>}
    </li>
  );
}
