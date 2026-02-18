const board = document.getElementById("board");
const size = 8;

for (let i = 0; i < size; i++) {
    const row = document.createElement("div");

    for (let j = 0; j < size; j++) {  
        const cell = document.createElement("div");
        cell.className = "cell";

        cell.dataset.x = i;
        cell.dataset.y = j;

        row.appendChild(cell);
    }
    board.appendChild(row);
}

function clearBoard() {
    document.querySelectorAll(".selected").forEach(cell => {
        cell.classList.remove("selected");
    });
}

board.addEventListener("click", function (e) {
    if (!e.target.classList.contains("cell"))
        return;

    clearBoard();

    const x = Number(e.target.dataset.x);
    const y = Number(e.target.dataset.y);

    color(x, y);

    for (let i = 1; i < size; i++) {   
        color(x + i, y + i);
        color(x - i, y - i);
        color(x + i, y - i);
        color(x - i, y + i);
    }
});

function color(x, y) {
    const cell = document.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
    if (cell) {
        cell.classList.add("selected");
    }
}
