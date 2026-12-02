import { orchestrate } from "../src/skills/orchestrator";
import { clearSession } from "../src/skills/sessionMemory";

async function run() {
  const userId = "week9-test-user";

  clearSession(userId);

  const tests = [
    "Find homes in Irvine",
    "What does DOM mean?",
    "What is the market like in Irvine?",
    "Find homes in Pasadena and tell me whether prices are rising",
  ];

  for (const query of tests) {
    console.log("\n==============================");
    console.log(`USER: ${query}`);
    console.log("==============================\n");

    const result = await orchestrate(query, userId);

    console.log(`Intent: ${result.intent}`);
    console.log(result.response);
  }
}

run().catch((error) => {
  console.error("Week 9 orchestrator test failed:");
  console.error(error);
});
