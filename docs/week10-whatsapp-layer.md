# Week 10: WhatsApp Communication Layer

## Goal

Week 10 connects the multi-agent orchestrator to a WhatsApp-style communication layer.

Users can interact conversationally to:

- Search for properties
- Refine searches across multiple messages
- Ask for recommendations
- Receive clean formatted property summaries

## WhatsApp Handler

Implemented in:

`src/skills/whatsappHandler.ts`

The handler:

1. Receives a user message and user ID
2. Sends the request to the Week 9 orchestrator
3. Formats the result for WhatsApp
4. Returns a user-friendly response
5. Handles errors safely

## Property Formatting

Property search results include:

- Address
- City
- Price
- Bedrooms
- Bathrooms
- Square footage
- Days on market

## Recommendation Formatting

Recommendation results include:

- Address
- City
- Price
- Bedrooms
- Bathrooms
- Square footage
- Hybrid match score
- Comp-supported price

## Multi-Turn Example

Example conversation:

User:
`Find homes in Irvine`

Assistant:
`What is your maximum budget?`

User:
`Under $1.2M`

Assistant:
`What type of property do you prefer — condo, townhome, or single family?`

User:
`Single family with at least 3 beds`

Assistant:
Returns formatted active listings.

User:
`Show me similar properties`

Assistant:
Returns the top 5 recommendations with similarity scores and comp-supported pricing.

## Testing

End-to-end WhatsApp-style test:

`tests/week10WhatsApp.test.ts`

The test successfully demonstrated:

- Multi-turn session memory
- Property search
- Formatted property results
- Recommendation routing
- Formatted recommendation results

## Week 10 Deliverable

Week 10 is complete at the handler level: the project can accept WhatsApp-style conversational messages, route them through the multi-agent orchestrator, and return clean formatted responses suitable for the WhatsApp channel.
