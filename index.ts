import type { worker } from "./alchemy.run.ts";
import { DurableObject } from "cloudflare:workers"
import { Schema } from "effect"
import { eq } from "drizzle-orm"
import { drizzle, DrizzleSqliteDODatabase } from "drizzle-orm/durable-sqlite"
import { migrate } from "drizzle-orm/durable-sqlite/migrator"
import migrations from "./migrations/migrations.js"
import { messages } from "./tables.ts"

export class Chatroom extends DurableObject<typeof worker.Env>  {
  db: DrizzleSqliteDODatabase

  constructor(ctx: DurableObjectState, env: typeof worker.Env) {
    super(ctx, env)
    this.db = drizzle(ctx.storage, { logger: false })
    ctx.blockConcurrencyWhile(() => this._migrate())
  }

  _migrate = () => migrate(this.db, migrations)

  messages = () => this.db.select().from(messages).where(
    eq(messages.chatroom, this.ctx.id.name!)
  ).limit(10)
  
  append = async (message: string) => {
    await this.db.insert(messages).values({
      chatroom: this.ctx.id.name!,
      message,
    })
  }
    
}

export default {
  async fetch(request: Request, env: typeof worker.Env) {
    const { pathname } = new URL(request.url)
    const chatroom = env.chatroom.getByName(pathname.slice(1))
    if (request.method === "GET" && pathname === "/") {
      return Response.json(await chatroom.messages())
    } else if (request.method === "POST") {
      const body = await request.json()
      const { message } = Schema.decodeUnknownSync(Schema.Struct({
        message: Schema.String
      }))(body)
      await chatroom.append(message)
      return new Response(null, { status: 200 })
    }
    return new Response(null, { status: 404 })
  },
}
