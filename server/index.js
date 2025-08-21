import express from "express"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

app.use(cors())

let game = {
  board: Array(9).fill(null), 
  players: [],                
  turn: "X"                   
}

io.on("connection", (socket) => {
  console.log("🟢 Игрок подключился:", socket.id)

  if (game.players.length < 2) {
    game.players.push(socket.id)
    socket.emit("init", { board: game.board, symbol: game.players[0] === socket.id ? "X" : "O" })
  } else {
    socket.emit("full", "Игра уже заполнена")
    return
  }

  socket.on("move", (index) => {
    if (game.board[index] === null && game.players.includes(socket.id)) {
      let symbol = game.players[0] === socket.id ? "X" : "O"

      if (symbol === game.turn) {
        game.board[index] = symbol
        game.turn = game.turn === "X" ? "O" : "X"

        io.emit("update", { board: game.board, turn: game.turn })
      }
    }
  })

  socket.on("disconnect", () => {
    console.log("Игрок отключился:", socket.id)
    game = { board: Array(9).fill(null), players: [], turn: "X" }
  })
})

server.listen(3000, () => console.log("Сервер запущен на http://localhost:3000"))
