let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll('.choice'); 
const msg = document.getElementById('msg');
const uscore = document.getElementById('userscore');
const cscore = document.getElementById('compscore');
const color = document.querySelector('body');

const gencompchoice = () => {
    const options = ['rock', 'paper', 'scissors'];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx]
}

let showwinner = (userwin) => {
    if(userwin){
        userScore++;
        msg.innerText = "You Win! 🎉";
        msg.style.backgroundColor = "green";
        uscore.innerText = userScore;
        color.style.backgroundColor = "#A4D4B4";
    }else{
        compScore++;
        console.log("Computer wins!");
        msg.innerText = "You Lose! 😞";
        msg.style.backgroundColor = "red";
        msg.style.color = "#FFCF9C";
        cscore.innerText = compScore;
        color.style.backgroundColor = "#F2B79F";
    }
}


const playgame = (userchoice) => {
    console.log("User choice is", userchoice);
const compchoice = gencompchoice();
    console.log("Computer choice is", compchoice);
if(userchoice === compchoice){
    console.log("It's a tie!");
    msg.innerText = "It's a tie! Play again.";
    msg.style.backgroundColor = "#B96D40";
    msg.style.color = "white";
    color.style.backgroundColor = "#BFADA3";
}else{
    let userwin = true;
    if(userchoice === 'rock'){
        // paper, scissors
        userwin =compchoice === 'paper' ? false : true;  
    } else if(userchoice === 'paper'){
        // scissors, rock
        userwin = compchoice === 'scissors' ? false : true;
    }else{
        // rock, paper
        userwin = compchoice === 'rock' ? false : true;
    }
    showwinner(userwin);
    
}
}

choices.forEach((choice) => {{
    choice.addEventListener('click', () => {
        const userchoice = choice.getAttribute('id');
        playgame(userchoice);
    });
}});