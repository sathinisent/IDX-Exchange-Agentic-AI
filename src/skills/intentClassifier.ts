export type Intent =
  | "search"
  | "market"
  | "recommend"
  | "knowledge"
  | "email"
  | "mixed"
  | "unknown";

export function classifyIntent(query: string): Intent {
  const text = query.toLowerCase();

  const searchTerms = [
    "find",
    "show me",
    "homes",
    "houses",
    "condos",
    "properties",
    "listings",
    "bedroom",
    "bedrooms",
  ];

  const marketTerms = [
    "market",
    "median price",
    "average price",
    "price trend",
    "prices rising",
    "prices falling",
    "prices are rising",
    "prices are falling",
    "days on market",
    "list-to-close",
    "sales",
  ];

  const recommendationTerms = [
    "similar",
    "recommend",
    "recommendation",
    "like this",
    "comparable",
    "alternatives",
  ];

  const knowledgeTerms = [
    "what does",
    "what is",
    "what are",
    "define",
    "meaning",
    "columns",
    "field",
  ];

  const emailTerms = [
    "email",
    "draft an email",
    "send an email",
  ];

  const hasSearch = searchTerms.some((term) =>
    text.includes(term)
  );

  const hasMarket = marketTerms.some((term) =>
    text.includes(term)
  );

  const hasRecommendation = recommendationTerms.some(
    (term) => text.includes(term)
  );

  const hasKnowledge = knowledgeTerms.some((term) =>
    text.includes(term)
  );

  const hasEmail = emailTerms.some((term) =>
    text.includes(term)
  );

  if (hasSearch && hasMarket) {
    return "mixed";
  }

  if (hasEmail) {
    return "email";
  }

  if (hasRecommendation) {
    return "recommend";
  }

  if (hasMarket) {
    return "market";
  }

  if (hasSearch) {
    return "search";
  }

  if (hasKnowledge) {
    return "knowledge";
  }

  return "unknown";
}
