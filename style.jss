body {
  margin: 0;
  background: #0c0f1a;
  color: #fff;
  font-family: Arial;
}

.top {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: #11152a;
}

.logo {
  font-weight: bold;
  font-size: 20px;
}

.wallet {
  color: #00ff9d;
}

.game {
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

#multiplier {
  font-size: 60px;
  color: #00ff9d;
}

.plane {
  font-size: 40px;
  margin-top: 10px;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 10px;
  padding: 15px;
}

input {
  width: 100px;
  padding: 10px;
}

button {
  padding: 10px 15px;
  background: #ff2e63;
  border: none;
  color: white;
  cursor: pointer;
}

.history {
  display: flex;
  gap: 5px;
  padding: 10px;
  overflow-x: auto;
}

.history div {
  background: #1b1f3b;
  padding: 5px 10px;
  border-radius: 5px;
}

.demo {
  position: fixed;
  bottom: 10px;
  right: 10px;
  opacity: 0.3;
}
