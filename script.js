 function getcomputerchoice() {
    let random = Math.random();
    if (random < 0.34) {
        return "rock";
    } else if (random <= 0.67) {
        return "paper";
    } else {
        return "scissors";
    }   
 }
 console.log(getcomputerchoice());
 function gethumanchoice() {
    let choice = prompt("Enterrock, paper, or scissors?");
    return choice.toLowerCase();
 }
 console.log(gethumanchoice()); 

 let humanscore = 0;
 let computerscore = 0;

 console.log(humanscore);
 console.log(computerscore);