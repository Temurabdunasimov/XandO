    const socket = io("http://localhost:3000")
    let symbol = null

    const boardDiv = document.getElementById("board")
    const statusDiv = document.getElementById("status")

    
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div")
      cell.classList.add("cell")
      cell.dataset.index = i
      cell.addEventListener("click", () => {
        if (cell.textContent === "") socket.emit("move", i)
      })
      boardDiv.appendChild(cell)
    }

    socket.on("init", (data) => {
      symbol = data.symbol
      statusDiv.textContent = `Ты играешь за ${symbol}`
    })

    socket.on("update", (data) => {
      const cells = document.querySelectorAll(".cell")
      data.board.forEach((val, i) => cells[i].textContent = val || "")
      statusDiv.textContent = `Ходит: ${data.turn}`
    })

    socket.on("full", (msg) => {
      statusDiv.textContent = msg
    })