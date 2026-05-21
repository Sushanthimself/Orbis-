/**
 * GitHub API Service
 */
import { GitHubStats, GitHubCommit } from '../types';

const GITHUB_API = 'https://api.github.com';

export async function fetchGitHubStats(
  username: string,
  token?: string
): Promise<GitHubStats> {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github.v3+json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  try {
    // Fetch user repos
    const reposRes = await fetch(`${GITHUB_API}/users/${username}/repos?per_page=100&sort=pushed`, {
      headers,
    });
    const repos = await reposRes.json();

    // Fetch recent events for commit counting
    const eventsRes = await fetch(`${GITHUB_API}/users/${username}/events?per_page=100`, {
      headers,
    });
    const events = await eventsRes.json();

    // Extract commit events
    const pushEvents = Array.isArray(events)
      ? events.filter((e: any) => e.type === 'PushEvent')
      : [];
    
    const recentCommits: GitHubCommit[] = pushEvents
      .flatMap((e: any) =>
        (e.payload?.commits || []).map((c: any) => ({
          sha: c.sha,
          message: c.message,
          date: e.created_at,
          repo: e.repo?.name || '',
        }))
      )
      .slice(0, 20);

    // Calculate streak from commit dates
    const commitDates = [...new Set(
      recentCommits.map((c) => c.date.split('T')[0])
    )].sort().reverse();

    let currentStreak = 0;
    const today = new Date().toISOString().split('T')[0];
    for (let i = 0; i < commitDates.length; i++) {
      const expected = new Date();
      expected.setDate(expected.getDate() - i);
      if (commitDates[i] === expected.toISOString().split('T')[0]) {
        currentStreak++;
      } else {
        break;
      }
    }

    // Extract top languages
    const languages = Array.isArray(repos)
      ? [...new Set(repos.map((r: any) => r.language).filter(Boolean))]
      : [];

    return {
      totalCommits: recentCommits.length,
      totalRepos: Array.isArray(repos) ? repos.length : 0,
      currentStreak,
      longestStreak: currentStreak,
      recentCommits,
      topLanguages: languages.slice(0, 5) as string[],
    };
  } catch (error) {
    console.error('GitHub API error:', error);
    return {
      totalCommits: 0,
      totalRepos: 0,
      currentStreak: 0,
      longestStreak: 0,
      recentCommits: [],
      topLanguages: [],
    };
  }
}
