import "dotenv/config";
import Client from "openai";
import type {
  ChatCompletionMessageParam,
  ChatCompletionCreateParamsNonStreaming,
} from "openai/resources/chat/completions";

const client = new Client({
  apiKey: process.env.FIREWORKS_API_KEY,
  baseURL: "https://api.fireworks.ai/inference/v1",
});

let messages: ChatCompletionMessageParam[] = [
  {
    role: "system",
    content: "You are a helpful assistant",
  },
  {
    role: "user",
    content: "write me a short story",
  },
];

const payload: ChatCompletionCreateParamsNonStreaming = {
  model: "accounts/fireworks/models/glm-4p6",
  messages,
  temperature: 0.3,
  max_tokens: 10000,
  tools: [
    {
      type: "function",
      function: {
        name: "getCurrentWeather",
        description: "Get the current weather in a given location",
        parameters: {
          type: "object",
          properties: {
            location: {
              type: "string",
              description: "The city and state, e.g. San Francisco, CA",
            },
            unit: {
              type: "string",
              description: "The unit of temperature",
              enum: ["celsius", "fahrenheit"],
            },
          },
        },
      },
    },
  ],
  stream: false,
};

async function main() {
  const turn1 = await client.chat.completions.create(payload);
  printResponse(turn1);

  messages.push({
    role: "assistant",
    content: turn1.choices[0].message?.content ?? "",
  });

  messages.push({
    role: "user",
    content: "in one sentence summarize the story you just wrote",
  });

  const turn2 = await client.chat.completions.create(payload);
  printResponse(turn2);
}

function printResponse(response: any) {
  console.log("--- START COMPLETION ---");
  for (const choice of response.choices) {
    // console.log(JSON.stringify(choice, null, 2));

    console.log("Reasoning:");
    console.log(choice.message?.reasoning_content);

    console.log("\n\nContent:");
    console.log(choice.message?.content);
  }
  console.log("--- END COMPLETION ---");
}

main();
