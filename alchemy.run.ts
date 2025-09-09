import { DurableObjectNamespace, Worker } from "alchemy/cloudflare";
import alchemy from "alchemy"
import type { Chatroom } from "./index.ts"

const app = await alchemy("chatroom-app")

export const worker = await Worker("chatroom-router", {
  entrypoint: "./index.ts",
  bindings: {
    chatroom: DurableObjectNamespace<Chatroom>("chatroom", {
      className: "Chatroom",
      sqlite: true,
    })
  },
})

console.log(worker.url)

await app.finalize()
