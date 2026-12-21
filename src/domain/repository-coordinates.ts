export interface RepositoryCoordinates {
  owner: string;
  repo: string;
}

export function repositoryCoordinatesOf(repository: string): RepositoryCoordinates {
  const [owner, repo] = repository.split('/');
  if (!owner || !repo) {
    throw new Error(`The repository must be given as owner/name, not "${repository}"`);
  }

  return {
    owner,
    repo,
  };
}
