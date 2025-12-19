# GLM 4.6 lost context when given tools

When making multi-turn requests with message history to GLM 4.6 previous messages are ignored if a tool is supplied.

This repo contains a test where we ask GLM 4.6 to write a short story. Then we send a follow up request asking it to summarize the story it just wrote. If tools are passed to the model it cannot summarize the previous message.

## Setup

Create a `.env` file in the root directory with the following variables:

```env
# .env
TOGETHER_API_KEY=
FIREWORKS_API_KEY=
```

Install dependencies:

```text
pnpm install
```

## Usage

Run each of the following scripts to see the output from the services:

| Command                                      | Description               | Expected response                           |
| -------------------------------------------- | ------------------------- | ------------------------------------------- |
| `pnpm tsx examples/together-sdk-no-tools.ts` | Together AI without tools | ✅ Model is able to read message history    |
| `pnpm tsx examples/together-sdk-tools.ts`    | Together AI with tools    | ❌ Model does not answer question correctly |
| `pnpm tsx examples/fireworks-tools.ts`       | Fireworks with tools      | ❌ Model does not answer question correctly |
