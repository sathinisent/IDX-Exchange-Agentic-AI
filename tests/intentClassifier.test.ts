import { classifyIntent } from "../src/skills/intentClassifier";

const tests = [
  ["Find homes in Irvine under $1.2M", "search"],
  ["What is the market like in Irvine?", "market"],
  ["Show me similar properties", "recommend"],
  ["What does DOM mean?", "knowledge"],
  [
    "Find me affordable homes in Pasadena and tell me whether prices are rising",
    "mixed",
  ],
  ["Draft an email with these listings", "email"],
];

let passed = 0;

for (const [query, expected] of tests) {
  const actual = classifyIntent(query);

  if (actual === expected) {
    console.log(`PASS: ${query} -> ${actual}`);
    passed++;
  } else {
    console.log(
      `FAIL: ${query} -> expected ${expected}, got ${actual}`
    );
  }
}

console.log(`\n${passed}/${tests.length} tests passed.`);
