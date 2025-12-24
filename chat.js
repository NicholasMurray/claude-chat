require("dotenv").config();
const Anthropic = require("@anthropic-ai/sdk");
const readline = require("readline");

// Initialize the Anthropic client with your API key
const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "your-api-key-here",
});

// Create readline interface for console input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Store conversation history
const conversationHistory = [];

async function chat(userMessage) {
  try {
    // Add user message to history
    conversationHistory.push({
      role: "user",
      content: userMessage,
    });

    // Call Claude API
    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: conversationHistory,
    });

    // Extract assistant's response
    const assistantMessage = response.content[0].text;

    // Add assistant response to history
    conversationHistory.push({
      role: "assistant",
      content: assistantMessage,
    });

    // Print response to console
    console.log("\nClaude:", assistantMessage);
  } catch (error) {
    console.error("\nError:", error.message);
  }
}

function promptUser() {
  rl.question("\nYou: ", async (input) => {
    const userInput = input.trim();

    // Exit conditions
    if (
      userInput.toLowerCase() === "exit" ||
      userInput.toLowerCase() === "quit"
    ) {
      console.log("\nGoodbye!");
      rl.close();
      return;
    }

    // Skip empty inputs
    if (!userInput) {
      promptUser();
      return;
    }

    // Process the message
    await chat(userInput);

    // Continue the conversation
    promptUser();
  });
}

// Start the app
console.log("Claude Console Chat");
console.log("===================");
console.log(
  'Type your messages and press Enter. Type "exit" or "quit" to end.\n'
);
promptUser();
