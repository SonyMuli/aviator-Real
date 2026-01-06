let balance = 10000
let currentRound = null
let running = false
let cashed = false
let multiplier = 1
let interval

const balEl = document.getElementById("balance")
const multEl = document.getElementById("multiplier")

function updateBalance() {
  balEl.innerText = balance.toFixed(2)
}

function start() {
  if (running) return

  const bet = Number(document.getElementById("bet").value)
  if (bet > balance || bet <= 0) return alert("Invalid bet")

  balance -= bet
  updateBalance()

  fetch("/api/round")
    .then(r => r.json())
    .then(data => {
      currentRound = { ...data, bet }
      run(data.crash)
    })
}

function run(crash) {
  running = true
  cashed = false
  multiplier = 1

  interval = setInterval(() => {
    multiplier += 0.01
    multEl.innerText = multiplier.toFixed(2) + "x"

    if (multiplier >= crash) {
      clearInterval(interval)
      multEl.innerText = "CRASHED " + crash + "x"
      end(false)
    }
  }, 40)
}

function cashOut() {
  if (!running || cashed) return
  cashed = true
  clearInterval(interval)

  const win = currentRound.bet * multiplier
  balance += win
  updateBalance()

  multEl.innerText = "CASHED " + multiplier.toFixed(2) + "x"
  end(true)
}

function end(won) {
  running = false
  addHistory(currentRound.crash)
}

function addHistory(val) {
  const h = document.getElementById("history")
  const d = document.createElement("div")
  d.innerText = val.toFixed(2) + "x"
  h.prepend(d)
}
