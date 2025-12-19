import "dotenv/config";
import Together from "together-ai";
import { ChatCompletion } from "together-ai/resources/chat.js";
import { CompletionCreateParams } from "together-ai/resources/chat/completions.mjs";

const together = new Together();

let messages: CompletionCreateParams.CompletionCreateParamsNonStreaming["messages"] =
  [
    {
      role: "system",
      content: "You are a helpful assistant",
    },
    {
      role: "user",
      content: "write me a short story",
    },
  ];

const payload: CompletionCreateParams.CompletionCreateParamsNonStreaming = {
  model: "zai-org/GLM-4.6",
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
  const turn1 = await together.chat.completions.create(payload);
  printResponse(turn1);

  messages.push({
    role: "assistant",
    content: turn1.choices[0].message?.content,
  });

  messages.push({
    role: "user",
    content: "in one sentence summarize the story you just wrote",
  });

  const turn2 = await together.chat.completions.create(payload);
  printResponse(turn2);
}

function printResponse(response: ChatCompletion) {
  console.log("--- START COMPLETION ---");
  for (const choice of response.choices) {
    // console.log(JSON.stringify(choice, null, 2));
    console.log("Reasoning:");
    // @ts-ignore
    console.log(choice.message?.reasoning);

    console.log("\n\nContent:");
    console.log(choice.message?.content);
  }
  console.log("--- END COMPLETION ---");
}

main();
