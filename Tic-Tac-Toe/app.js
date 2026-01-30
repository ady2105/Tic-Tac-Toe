let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-game-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let resetBtnContainer = document.querySelector(".reset-btn-hide");
let gameContainer = document.querySelector(".game-hide");
// PlayerX and PlayerO moves
let turnO = true;
gameContainer.classList.remove("game-hide");
resetBtnContainer.classList.remove("reset-btn-hide");

// Function to check for a win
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

const resetGame = () =>{
    turnO = true;
    gameContainer.classList.remove("game-hide");
    msgContainer.classList.add("hide");
    for(box of boxes){
        box.innerText = "";
        box.disabled = false;
    }
};

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
       
        console.log("Box clicked");

         if(turnO){
            box.innerText ="O";
            turnO = false;
            
        }
        else{
            box.innerText ="X";
            turnO= true;
        }
        box.disabled = true;

        checkWin();
    });
    resetBtnContainer.classList.remove("reset-btn-hide");
});

const disableBoxes = () =>{
    for(box of boxes){
        box.disabled = true;
    }
}

const showWinner =(winner) =>{
    disableBoxes();
    msgContainer.classList.remove("hide");
    msg.innerText = `Congrats! the Winner is ${winner}`;
    resetBtnContainer.classList.add("reset-btn-hide");
    gameContainer.classList.add("game-hide");

}

const checkWin =()=>{
    for(let pattern of winPatterns){
        let position1 = boxes[pattern[0]].innerText;
        let position2 = boxes[pattern[1]].innerText;
        let position3 = boxes[pattern[2]].innerText;

        if(position1 !== "" && position2 !== "" && position3 !== ""){
            if(position1 === position2 && position2 === position3){
                console.log("Winner", position1);

                showWinner(position1);
            }
        }
    }

}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);