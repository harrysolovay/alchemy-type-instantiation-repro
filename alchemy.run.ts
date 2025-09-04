import { DurableObjectNamespace, Worker } from "alchemy/cloudflare";

export const worker = await Worker("Worker", {
  name: "my-worker",
  entrypoint: "./index.ts",
  bindings: {
    counter: DurableObjectNamespace("counter", {
      className: "Counter",
      sqlite: true
    })
  },
})
