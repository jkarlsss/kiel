import { task } from "@trigger.dev/sdk";

export const helloWorld = task({
  id: "hello-world",
  run: async (payload: { message: string }) => {
    console.log(payload.message);

    return {
      message: payload.message,
      timestamp: new Date().toISOString(),
    };
  },
});
