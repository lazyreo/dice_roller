

function rollDice(){
    const inputNumOfDice = document.getElementById("inputNumOfDice");
    const rollBtn = document.getElementById("rollBtn");
    const resultOfDiceRoll = document.getElementById("resultOfDiceRoll");
    const resultDiceimages = document.getElementById("resultDiceimages");

    if (inputNumOfDice.value <= 10){
        n = inputNumOfDice.value;
    }
    else{
        window.alert("Dice number cannot be more than 10!");
        return;
    }

    let images = [];
    for(let i = 1; i <= n; i++){
        r = Math.floor(Math.random() * 6 + 1);
        images.push(`<img src = "dice_images/${r}.jpg" alt="Dice ${r}">`);
    }

    resultDiceimages.innerHTML = images.join(' ');
    return;
}