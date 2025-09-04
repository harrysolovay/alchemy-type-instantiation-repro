import type { worker } from "./alchemy.run";
import type { DurableObjectState } from "@cloudflare/workers-types"

export class Counter {
  declare env: typeof worker.Env;
  state

  constructor(state: DurableObjectState) {
    this.state = state;
  }

  async fetch(request: Request) {
    const { pathname } = new URL(request.url);

    // Retrieve current count
    let count = (await this.state.storage.get("count") as number) ?? 0;

    if (pathname === "/increment") {
      count++;
    } else if (pathname === "/decrement") {
      count--;
    } else {
      return new Response(undefined, {
        status: 404,
      })
    }

    await this.state.storage.put("count", count);

    return Response.json({ count });
  }
}

export default {
  async fetch(request: Request, env: typeof worker.Env) {
    // Create an ID for the Counter (different IDs = different Counter instances)
    const id = env.counter.idFromName("A");

    // Get a stub for the Counter instance
    const stub = env.counter.get(id);

    // Forward the request to the Durable Object
    return stub.fetch(request);
  },
}
