let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
let userscroepara = document.querySelector(".user-score");
let compscroepara = document.querySelector(".comp-score");

let msg = document.querySelector("#msg");


let drawgame = () => {
    msg.innerText = "Game Was Draw!"
    msg.style.backgroundColor = "#808080";
}

const compwin = () => {
    const winpat = ['rock', 'paper', 'scissors'];
    let rdmidx = Math.floor(Math.random() * 3);
    return winpat[rdmidx];
}

let showwinner = (userchoice, userwin, compchoice) => {
    if (userwin === true) {
        userScore++;
        userscroepara.innerText = userScore;
        msg.innerText = "You Win!";
        msg.style.backgroundColor = "#008000";
    } else {
        compScore++;
        compscroepara.innerText = compScore;
        msg.innerText = "Computer Win!";
        msg.style.backgroundColor = "#ff0000";
    }
};

const playgame = (userchoice) => {
    let compchoice = compwin();
    if (userchoice === compchoice) {
        drawgame();
        return;
    }
    let userwin;
    if (userchoice === 'rock') {
        //paper scissors
        userwin = compchoice === 'paper' ? false : true;
    } else if (userchoice === 'paper') {
        // rock scissors
        userwin = compchoice === 'rock' ? true : false;

    } else {
        // rock paper
        let userwin = compchoice === 'rock' ? false : true;

    }
    showwinner(userchoice, userwin, compchoice);

};

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});