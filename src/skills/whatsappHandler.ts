import { orchestrate } from "./orchestrator";

function formatListing(listing: any): string {
  return [
    `🏠 *${listing.L_Address}, ${listing.L_City}*`,
    `💰 $${Number(listing.price).toLocaleString()}`,
    `🛏 ${listing.beds} bd | ${listing.baths} ba`,
    `📐 ${listing.sqft} sqft`,
    listing.DaysOnMarket !== undefined
      ? `📅 ${listing.DaysOnMarket} days on market`
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function formatForWhatsApp(result: any): string {
  if (result.result?.listings?.length) {
    return result.result.listings
      .slice(0, 5)
      .map(formatListing)
      .join("\n\n");
  }

  if (result.recommendations?.length) {
    return result.recommendations
      .slice(0, 5)
      .map((item: any, index: number) => {
        const listing = item.listing;

        return [
          `${index + 1}. 🏠 *${listing.L_Address}, ${listing.L_City}*`,
          `💰 $${Number(listing.price).toLocaleString()}`,
          `🛏 ${listing.beds} bd | ${listing.baths} ba`,
          `📐 ${listing.sqft} sqft`,
          `⭐ Match score: ${item.score}`,
          `📊 Comp-supported price: $${Number(
            item.comp.comp_price
          ).toLocaleString()}`,
        ].join("\n");
      })
      .join("\n\n");
  }

  if (result.response) {
    return result.response;
  }

  return "No results found.";
}

export async function onWhatsAppMessage(
  message: string,
  userId: string
): Promise<string> {
  try {
    const result = await orchestrate(message, userId);

    return formatForWhatsApp(result);
  } catch (error) {
    console.error("WhatsApp orchestration error:", error);

    return "Sorry, I hit an issue. Please try again.";
  }
}
