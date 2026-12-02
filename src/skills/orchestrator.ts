import { classifyIntent } from "./intentClassifier";
import { conversationalPropertyAgent } from "./conversationalPropertyAgent";
import { marketStatsAgent } from "./marketStatsAgent";
import { recommendationAgent } from "./recommendationAgent";
import { ragAgent } from "./ragAgent";
import { getSession } from "./sessionMemory";

function extractCity(query: string): string | null {
  const match = query.match(
    /(?:in|for)\s+([A-Za-z\s]+?)(?:\s+under|\s+with|\s+and|\s+where|\?|$)/i
  );

  return match?.[1]?.trim() ?? null;
}

function getResponseText(result: any): string {
  if (typeof result === "string") {
    return result;
  }

  if (result?.response) {
    return result.response;
  }

  if (result?.message) {
    return result.message;
  }

  return "No response returned.";
}

export async function orchestrate(
  query: string,
  userId: string
) {
let intent = classifyIntent(query);

const existingSession = getSession(userId);

if (
  intent === "unknown" &&
  (
    existingSession.city ||
    existingSession.maxPrice ||
    existingSession.beds ||
    existingSession.baths ||
    existingSession.type
  )
) {
  intent = "search";
}
  switch (intent) {
    case "search": {
      const result = await conversationalPropertyAgent(
        userId,
        query
      );

      return {
        intent,
        result,
        response: getResponseText(result),
      };
    }

    case "market": {
      const city = extractCity(query);

      if (!city) {
        return {
          intent,
          response:
            "Which California city would you like market statistics for?",
        };
      }

      const result = await marketStatsAgent(city);

      return {
        intent,
        ...result,
      };
    }

    case "recommend": {
      const session = getSession(userId);
      const firstListing = session.lastResults?.[0];

      if (!firstListing) {
        return {
          intent,
          response:
            "Please search for a property first so I know which listing to use for recommendations.",
        };
      }

      const results = await recommendationAgent(
        firstListing.L_Address
      );

      return {
        intent,
        recommendations: results,
        response: `I found ${results.length} similar properties.`,
      };
    }

    case "knowledge": {
      const result = await ragAgent(query);

      return {
        intent,
        ...result,
        response: result.answer,
      };
    }

    case "mixed": {
      const city = extractCity(query);

      if (!city) {
        return {
          intent,
          response:
            "I can search properties and analyze the market together, but I need a city.",
        };
      }

      const [searchResult, marketResult] =
        await Promise.all([
          conversationalPropertyAgent(userId, query),
          marketStatsAgent(city),
        ]);

      const searchText = getResponseText(searchResult);

      return {
        intent,
        search: searchResult,
        market: marketResult,
        response: [
          "PROPERTY SEARCH",
          searchText,
          "",
          "MARKET ANALYSIS",
          marketResult.response,
        ].join("\n"),
      };
    }

    case "email": {
      return {
        intent,
        response:
          "Email drafting will be connected in Week 11.",
      };
    }

    default:
      return {
        intent: "unknown",
        response:
          "I'm not sure how to help with that. Try asking about properties, market trends, recommendations, or real estate terms.",
      };
  }
}
