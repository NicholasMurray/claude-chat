# Claude Console Chat

A simple Node.js console application for chatting with Claude AI through the Anthropic API.

## Prerequisites

- Node.js installed on your system
- An Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))

## Setup

1. Clone or download this project

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```
ANTHROPIC_API_KEY=your-api-key-here
```

Replace `your-api-key-here` with your actual Anthropic API key.

## Usage

Run the application:

```bash
node chat.js
```

- Type your messages and press Enter to chat with Claude
- The conversation maintains context across messages
- Type `exit` or `quit` to end the session

## Example

```
Claude Console Chat
===================
Type your messages and press Enter. Type "exit" or "quit" to end.

You: Hello! What can you help me with?

Claude: Hi! I'm Claude, and I can help you with a wide variety of tasks...

You: exit

Goodbye!
```

## Dependencies

- `@anthropic-ai/sdk` - Official Anthropic API client
- `dotenv` - Loads environment variables from .env file

## Note

Never commit your `.env` file to version control. It's already included in `.gitignore` to protect your API key.
