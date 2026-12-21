import assert from 'node:assert/strict';

import type {
  NotesAuthor,
  ReleaseDemand,
  ReleasePlanner,
  ReleasePublisher,
  ReleasePullRequest,
  ReleasePullRequestDraft,
  Reporter,
  RepositoryReader,
} from '../src/application/ports.ts';
import type { WrittenEntry, WrittenNotes } from '../src/domain/release-notes.ts';
import type { CommitSummary, ReleasePlan } from '../src/domain/release-plan.ts';
import type { CommitDetails } from '../src/domain/release-source.ts';

import { isReleaseTag } from '../src/domain/release-plan.ts';

export class FixedAuthor implements NotesAuthor {
  readonly answers: readonly (Error | WrittenNotes)[];
  calls = 0;
  demands: ReleaseDemand[] = [];

  constructor(...answers: readonly (Error | WrittenNotes)[]) {
    this.answers = answers;
  }

  write(_source: unknown, _configuration: unknown, demand: ReleaseDemand): Promise<WrittenNotes> {
    this.demands.push(demand);
    const answer = itemAt(this.answers, Math.min(this.calls, this.answers.length - 1));
    this.calls += 1;

    return answer instanceof Error ? Promise.reject(answer) : Promise.resolve(answer);
  }
}

export class FixedPlanner implements ReleasePlanner {
  readonly plan_: ReleasePlan | undefined;
  requests: Parameters<ReleasePlanner['plan']>[0][] = [];

  constructor(plan: ReleasePlan | undefined) {
    this.plan_ = plan;
  }

  plan(request: Parameters<ReleasePlanner['plan']>[0]): Promise<ReleasePlan | undefined> {
    this.requests.push(request);

    return Promise.resolve(this.plan_);
  }
}

export class InMemoryReader implements RepositoryReader {
  readonly commits = new Map<string, CommitDetails>();
  compared: CommitSummary[] = [];
  readonly files = new Map<string, string>();
  readonly repository = 'owner/project';
  readonly tags = new Set<string>();

  commitDetails(sha: string): Promise<CommitDetails> {
    return Promise.resolve(
      this.commits.get(sha) ?? {
        authorLogin: 'someone',
        files: [],
        message: `feat: ${sha}`,
        pullRequest: undefined,
      },
    );
  }

  commitsBetween(): Promise<CommitSummary[]> {
    return Promise.resolve(this.compared);
  }

  defaultBranch(): Promise<string> {
    return Promise.resolve('main');
  }

  fileAt(path: string): Promise<string | undefined> {
    return Promise.resolve(this.files.get(path));
  }

  firstParentOf(): Promise<string> {
    return Promise.resolve('parent');
  }

  hasReleaseTag(): Promise<boolean> {
    return Promise.resolve([...this.tags].some(isReleaseTag));
  }

  headOf(): Promise<string> {
    return Promise.resolve('head');
  }

  pathsAt(): Promise<string[]> {
    return Promise.resolve([...this.files.keys()]);
  }

  tagExists(tag: string): Promise<boolean> {
    return Promise.resolve(this.tags.has(tag));
  }
}

export class RecordingPublisher implements ReleasePublisher {
  closed: ReleasePullRequest[] = [];
  merged: ReleasePullRequest | undefined;
  open: ReleasePullRequest | undefined;
  releases: { body: string; tag: string; targetSha: string }[] = [];
  written: ReleasePullRequestDraft[] = [];

  closePullRequest(pullRequest: ReleasePullRequest): Promise<void> {
    this.closed.push(pullRequest);

    return Promise.resolve();
  }

  createRelease(release: { body: string; tag: string; targetSha: string }): Promise<boolean> {
    this.releases.push(release);

    return Promise.resolve(true);
  }

  findLatestMergedPullRequest(): Promise<ReleasePullRequest | undefined> {
    return Promise.resolve(this.merged);
  }

  findOpenPullRequest(): Promise<ReleasePullRequest | undefined> {
    return Promise.resolve(this.open);
  }

  writePullRequest(
    draft: ReleasePullRequestDraft,
    open: ReleasePullRequest | undefined,
  ): Promise<ReleasePullRequest> {
    this.written.push(draft);

    return Promise.resolve(
      open ?? {
        body: draft.body,
        mergeCommitSha: null,
        number: 7,
        url: 'https://example.test/pull/7',
      },
    );
  }
}

export class RecordingReporter implements Reporter {
  infos: string[] = [];
  warnings: string[] = [];

  info(message: string): void {
    this.infos.push(message);
  }

  warning(message: string): void {
    this.warnings.push(message);
  }
}

export function itemAt<Item>(items: readonly Item[], index: number): Item {
  return present(items[index]);
}

export function present<Value>(value: undefined | Value): Value {
  assert.ok(value !== undefined, 'a value the test counts on is missing');

  return value;
}

export function writtenEntry(
  category: string,
  text: string,
  pullRequests: number[] = [],
): WrittenEntry {
  return {
    category,
    pull_requests: pullRequests,
    text: {
      en: text,
      'pt-BR': text,
    },
  };
}

export function writtenNotes(...entries: WrittenEntry[]): WrittenNotes {
  return {
    entries,
    summary: {
      en: '',
      'pt-BR': '',
    },
  };
}
