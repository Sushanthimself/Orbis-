/**
 * LeetCode API Service
 * Uses the public LeetCode GraphQL API endpoint.
 */
import { LeetCodeStats, LeetCodeSubmission } from '../types';

const LEETCODE_API = 'https://leetcode.com/graphql';

export async function fetchLeetCodeStats(username: string): Promise<LeetCodeStats> {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
          recentAcSubmissionList(limit: 10) {
            title
            timestamp
          }
        }
      }
    `;

    const response = await fetch(LEETCODE_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { username } }),
    });

    const data = await response.json();
    const user = data?.data?.matchedUser;

    if (!user) {
      return getEmptyStats();
    }

    const submissions = user.submitStatsGlobal?.acSubmissionNum || [];
    const easySolved = submissions.find((s: any) => s.difficulty === 'Easy')?.count || 0;
    const mediumSolved = submissions.find((s: any) => s.difficulty === 'Medium')?.count || 0;
    const hardSolved = submissions.find((s: any) => s.difficulty === 'Hard')?.count || 0;

    const recentSubmissions: LeetCodeSubmission[] = (
      user.recentAcSubmissionList || []
    ).map((s: any) => ({
      title: s.title,
      difficulty: 'Medium' as const, // API doesn't return difficulty for recent
      timestamp: new Date(parseInt(s.timestamp) * 1000).toISOString(),
    }));

    return {
      totalSolved: easySolved + mediumSolved + hardSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      recentSubmissions,
      topicBreakdown: {},
    };
  } catch (error) {
    console.error('LeetCode API error:', error);
    return getEmptyStats();
  }
}

function getEmptyStats(): LeetCodeStats {
  return {
    totalSolved: 0,
    easySolved: 0,
    mediumSolved: 0,
    hardSolved: 0,
    recentSubmissions: [],
    topicBreakdown: {},
  };
}
