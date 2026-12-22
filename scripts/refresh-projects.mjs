// Refresh the public GitHub snapshot explicitly. Builds and page loads work offline.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const file = new URL('../src/data/projects.json', import.meta.url);
const { repositories } = JSON.parse(readFileSync(file, 'utf8'));
const fields = repositories.map(({ repo }, i) => {
  const [owner, name] = repo.split('/');
  return `r${i}: repository(owner:${JSON.stringify(owner)}, name:${JSON.stringify(name)}) {
    nameWithOwner visibility stargazerCount forkCount primaryLanguage { name color }
    licenseInfo { spdxId } latestRelease { tagName }
    defaultBranchRef { target { ... on Commit { committedDate } } }
  }`;
});
const { data } = JSON.parse(execFileSync('gh', [
  'api', 'graphql', '-f', `query=query { ${fields.join('\n')} }`,
], { encoding: 'utf8' }));

for (const [i, project] of repositories.entries()) {
  const repo = data[`r${i}`];
  if (repo?.visibility !== 'PUBLIC' || repo.nameWithOwner !== project.repo) {
    throw new Error(`Check the public repository name for ${project.repo}`);
  }
  project.stats = {
    stars: repo.stargazerCount,
    forks: repo.forkCount,
    language: repo.primaryLanguage,
    license: repo.licenseInfo?.spdxId,
    release: repo.latestRelease?.tagName,
    updated: repo.defaultBranchRef.target.committedDate.slice(0, 10),
  };
}
const asOf = new Date().toISOString().slice(0, 10);
writeFileSync(file, JSON.stringify({ asOf, repositories }, null, 2) + '\n');
console.log(`Updated GitHub stats for ${repositories.length} public repositories.`);
