// x402 resource descriptions — exact strings carried in the 402 challenges
// (api/v1/quick-check, api/v1/audit) and mirrored in OpenAPI. Winning
// pattern (Dec 14, 2026): query variants repeated 2-3x, named return
// fields, use-case, errors-not-charged (x402 path settles only on success),
// <=500 chars. Quick 486 chars, audit 495 chars.
export const QUICK_CHECK_DESCRIPTION =
  "AI search visibility check (GEO quick check): does your brand show up in AI search and LLM recommendations? Send brand + query (e.g. Nike, 'best running shoes') to check brand visibility in AI answers from live web search citations. Returns score (0-100), label (Strong, Moderate, Weak, Not Found), topCitations (url, title, snippet, source, position), quickTips and checkedAt. Fast GEO / answer-engine optimization (AEO) brand check. $0.01 per call, no API key; errors are not charged.";

export const AUDIT_DESCRIPTION =
  "GEO audit and AI search visibility audit: full brand visibility audit for AI search, answer engines and LLM recommendations - does your brand get cited in AI answers? Send brand + query; searches Brave and Exa (up to 20 results, deduped) and returns score (0-100), label, citations (url, title, snippet, source, position), llmIndexStatus (braveIndexed, exaIndexed, estimatedReach), up to 6 recommendations and searchedAt. Deep GEO / AEO audit. $0.10 per call, no API key; errors are not charged.";
