const express = require("express")
const crypto = require("crypto")
const app = express()

app.use(express.static("public"))

let round = 0
let history = []

function sha256(data) {
  return crypto.createHash("sha256").update(data).digest("hex")
}

function crashFromHash(hash) {
  const h = parseInt(hash.substring(0, 13), 16)
  const e = Math.pow(2, 52)
  return Math.max(1, Math.floor((100 * e - h) / (e - h)) / 100)
}

app.get("/api/round", (req, res) => {
  round++
  const serverSeed = crypto.randomBytes(32).toString("hex")
  const clientSeed = "demo-client"
  const nonce = round

  const hash = sha256(serverSeed + clientSeed + nonce)
  const crash = crashFromHash(hash)

  const data = { round, hash, crash, serverSeed }
  history.push(data)

  res.json(data)
})

app.get("/api/history", (req, res) => {
  res.json(history.slice(-12))
})

app.listen(3000, () => console.log("Running on http://localhost:3000"))
