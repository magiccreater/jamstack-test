export type Repository = {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  updatedAt: string;
  visibility: string;
  archived: boolean;
};

type GitHubRepository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  visibility: string;
  archived: boolean;
};

const BASE_URL = "https://api.github.com/orgs/github/repos";

export async function fetchRepositories(page: number, signal?: AbortSignal): Promise<Repository[]> {
  const url = new URL(BASE_URL);
  url.searchParams.set("sort", "name");
  url.searchParams.set("per_page", "10");
  url.searchParams.set("page", String(page));

  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status}`);
  }

  const data = (await response.json()) as GitHubRepository[];
  return data.map(mapRepository);
}

function mapRepository(repo: GitHubRepository): Repository {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    htmlUrl: repo.html_url,
    language: repo.language,
    stargazersCount: repo.stargazers_count,
    forksCount: repo.forks_count,
    updatedAt: repo.updated_at,
    visibility: repo.visibility,
    archived: repo.archived,
  };
}
