import { onWhatsAppMessage } from "../src/skills/whatsappHandler";
import { clearSession } from "../src/skills/sessionMemory";

async function run() {
  const userId = "whatsapp-test-user";

  clearSession(userId);

  const messages = [
    "Find homes in Irvine",
    "Under $1.2M",
    "Single family with at least 3 beds",
    "Show me similar properties",
  ];

  for (const message of messages) {
    console.log("\n==============================");
    console.log(`WHATSAPP USER: ${message}`);
    console.log("==============================\n");

    const response = await onWhatsAppMessage(
      message,
      userId
    );

    console.log(response);
  }
}

run().catch((error) => {
  console.error("Week 10 WhatsApp test failed:");
  console.error(error);
});
