let player = "X";
let gameOver = false;

function play(number) {
    if (gameOver) {
        return;
    }

    let cell = document.getElementById("cell" + number);

    if (cell.textContent === "") {
        cell.textContent = player;

        if (checkWinner()) {
            document.getElementById("msg").textContent = "Player " + player + " Wins!";
            gameOver = true;
            return;
        }

        if (isBoardFull()) {
            document.getElementById("msg").textContent = "It's a Draw!";
            gameOver = true;
            return;
        }

        if (player == "X") {
            player = "O";
        } else {
            player = "X";
        }

        document.getElementById("msg").textContent = "Player " + player + " Turn";
    }
}

function checkWinner() {
    let cell1 = document.getElementById("cell1").textContent;
    let cell2 = document.getElementById("cell2").textContent;
    let cell3 = document.getElementById("cell3").textContent;
    let cell4 = document.getElementById("cell4").textContent;
    let cell5 = document.getElementById("cell5").textContent;
    let cell6 = document.getElementById("cell6").textContent;
    let cell7 = document.getElementById("cell7").textContent;
    let cell8 = document.getElementById("cell8").textContent;
    let cell9 = document.getElementById("cell9").textContent;

    if (cell1 !== "") { if (cell1 == cell2) { if (cell2 == cell3) { return true; } } }
    if (cell4 !== "") { if (cell4 == cell5) { if (cell5 == cell6) { return true; } } }
    if (cell7 !== "") { if (cell7 == cell8) { if (cell8 == cell9) { return true; } } }

    if (cell1 !== "") { if (cell1 == cell4) { if (cell4 == cell7) { return true; } } }
    if (cell2 !== "") { if (cell2 == cell5) { if (cell5 == cell8) { return true; } } }
    if (cell3 !== "") { if (cell3 == cell6) { if (cell6 == cell9) { return true; } } }

    if (cell1 !== "") { if (cell1 == cell5) { if (cell5 == cell9) { return true; } } }
    if (cell3 !== "") { if (cell3 == cell5) { if (cell5 == cell7) { return true; } } }

    return false;
}

function isBoardFull() {
    if (document.getElementById("cell1").textContent === "") return false;
    if (document.getElementById("cell2").textContent === "") return false;
    if (document.getElementById("cell3").textContent === "") return false;
    if (document.getElementById("cell4").textContent === "") return false;
    if (document.getElementById("cell5").textContent === "") return false;
    if (document.getElementById("cell6").textContent === "") return false;
    if (document.getElementById("cell7").textContent === "") return false;
    if (document.getElementById("cell8").textContent === "") return false;
    if (document.getElementById("cell9").textContent === "") return false;

    return true;
}

function restart() {
    window.location.href = "index.html";
}
