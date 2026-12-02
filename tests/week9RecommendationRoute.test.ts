import { orchestrate } from "../src/skills/orchestrator";
import { clearSession } from "../src/skills/sessionMemory";

async function run() {
  const userId = "week9-recommend-user";

  clearSession(userId);

  console.log("STEP 1");
  console.log(
    (await orchestrate("Find homes in Irvine", userId)).response
  );

  console.log("\nSTEP 2");
  console.log(
    (await orchestrate("Under $1.2M", userId)).response
  );

  console.log("\nSTEP 3");
  console.log(
    (
      await orchestrate(
        "Single family with at least 3 beds",
        userId
      )
    ).response
  );

  console.log("\nSTEP 4 - RECOMMEND");
  const result = await orchestrate(
    "Show me similar properties",
    userId
  );

  console.log(`Intent: ${result.intent}`);
  console.log(result.response);

  if ("recommendations" in result && result.recommendations) {
    for (const recommendation of result.recommendations) {
      console.log(
        `${recommendation.listing.L_Address}, ` +
        `${recommendation.listing.L_City} | ` +
        `Score: ${recommendation.score}`
      );
    }
  }
}

run().catch((error) => {
  console.error("Week 9 recommendation route test failed:");
  console.error(error);
});
