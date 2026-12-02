# Week 9: Multi-Agent Orchestration

## Goal

Week 9 combines the specialized agents from previous weeks into a single orchestrator that routes user queries to the correct capability.

## Supported Intents

The orchestrator supports:

- search
- market
- recommend
- knowledge
- mixed
- email placeholder
- unknown

## Intent Classification

Implemented in:

`src/skills/intentClassifier.ts`

The classifier identifies whether a query is about property search, market statistics, recommendations, real estate knowledge, or multiple intents at once.

## Orchestrator

Implemented in:

`src/skills/orchestrator.ts`

The orchestrator routes queries to:

- Conversational property search agent
- Market statistics agent
- Recommendation agent
- RAG knowledge agent

It also preserves multi-turn property search context using session memory.

## Multi-Turn Routing

If a user starts a property search and then sends a follow-up such as:

`Under $1.2M`

the orchestrator recognizes that an active search session already exists and continues routing the message to the conversational property search agent.

## Mixed Intent

The orchestrator can handle a query such as:

`Find homes in Pasadena and tell me whether prices are rising`

It routes the request to both:

- property search
- market statistics

and combines both responses.

## Recommendation Routing

The recommendation route uses the latest property search results stored in session memory.

Example flow:

1. Find homes in Irvine
2. Under $1.2M
3. Single family with at least 3 beds
4. Show me similar properties

The system successfully returned 5 recommended active listings.

Example results included:

- 225 Blue Wing, Irvine
- 4449 Via Precipicio, San Diego
- 92 Patrick Way, Half Moon Bay
- 12611 Loraleen Street, Garden Grove
- 882 Sunset Place, Diamond Bar

## Testing

Intent classifier:

`tests/intentClassifier.test.ts`

Main orchestrator test:

`tests/week9Orchestrator.test.ts`

Recommendation route test:

`tests/week9RecommendationRoute.test.ts`

The tests verify search, market, knowledge, mixed-intent, multi-turn, and recommendation routing.

## Week 9 Deliverable

Week 9 is complete: the project now has a single orchestration entry point that routes requests across the specialized agents and supports mixed-intent and multi-turn interactions.
