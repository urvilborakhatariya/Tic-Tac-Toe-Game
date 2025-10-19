let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#new-btn");


let turnO = true;
let count = 0;

const winPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const disableboxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enableboxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const resetBtn = () => {
    enableboxes();
    turnO = true;
    msgcontainer.classList.add("hide");
    count = 0;
}

const gameDraw = () => {
    msg.innerText = "Game Draw";
    msgcontainer.classList.remove("hide");
    
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "green";
            turnO = false;

        } else {
            box.innerText = "X";
            turnO = true;
            box.style.color = "black";
        }
        box.disabled = true;

        let isWinner = checkWinner();

        count++;
        if(count === 9 && !isWinner){
            gameDraw();
        }
    });
});

const showWinner = (winner) => {
    msg.innerText = `Congratulation, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
            }
        }
    }
}

reset.addEventListener("click", resetBtn);
newBtn.addEventListener("click", resetBtn);