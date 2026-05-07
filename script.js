let boxContainer = document.querySelector(".box_container");
let resetbtn = document.querySelector(".reset-btn");
let newgamebtn = document.querySelector(".newgame-btn");
let winner = document.querySelector("#winner");
let scoreDiv = document.querySelector(".score_board");
let x_score = document.querySelector(".x_score");
let o_score = document.querySelector(".o_score");

console.log(scoreDiv);
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let boxes = ["", "", "", "", "", "", "", "", ""];
let currPlayer = "X";
let gameOver = false;
let x = 0;
let o = 0;
// let score = 0;

function initialGame() {
  boxContainer.innerHTML = ""; // clear board if re-run
  o_score.textContent = `O : ${o}`;
  x_score.textContent = `X: ${x}`;

  for (let i = 0; i < 9; i++) {
    const box = document.createElement("div");
    box.classList.add("box");
    boxContainer.append(box);

    box.addEventListener("click", () => {
      if (gameOver || boxes[i] !== "") return;

      // update state
      boxes[i] = currPlayer;
      box.textContent = currPlayer;

      // check winner
      const result = checkWinner();

      if (result) {
        winner.textContent = "Winner : " + result;
        if (result === "X") {
          x += 1;
          x_score.textContent = `X: ${x}`;
        } else {
          o += 1;
          o_score.textContent = `O : ${o}`;
        }

        gameOver = true;
        return;
      }

      // check draw
      if (!boxes.includes("")) {
        winner.textContent = "Draw";
        gameOver = true;
        return;
      }

      // switch player
      currPlayer = currPlayer === "X" ? "O" : "X";
    });
  }
}

initialGame();

function checkWinner() {
  for (const [a, b, c] of winPatterns) {
    if (boxes[a] && boxes[a] === boxes[b] && boxes[a] === boxes[c]) {
      return boxes[a];
    }
  }
}

console.log(boxes);

const reset = () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i] = "";
  }

  allboxes = document.querySelectorAll(".box");
  allboxes.forEach((box) => {
    box.textContent = "";
  });

  winner.textContent = "";
  gameOver = false;
  currPlayer = "X";
};

resetbtn.addEventListener("click", reset);
newgamebtn.addEventListener("click", () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i] = "";
  }

  allboxes = document.querySelectorAll(".box");
  allboxes.forEach((box) => {
    box.textContent = "";
  });
  x = 0;
  x_score.textContent = `X: ${x}`;

  o = 0;
  o_score.textContent = `O : ${o}`;

  winner.textContent = "";
  gameOver = false;
  currPlayer = "X";
});
