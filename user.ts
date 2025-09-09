const ENDPOINT = "https://chatroom-app-chatroom-router-harrysolovay.harrysolovay.workers.dev"

const DEV_ENDPOINT = "http://localhost:1337"
const NYC_CHATROOM_ENDPOINT = `${DEV_ENDPOINT}/nyc`

await fetch(NYC_CHATROOM_ENDPOINT, {
  method: "POST",
  body: JSON.stringify({
    message: "Hi! I quite like NYC."
  })
})

const result = await fetch(NYC_CHATROOM_ENDPOINT, {
  method: "GET"
}).then((v) => v.json()).catch((e) => console.log(e))

console.log(result)

