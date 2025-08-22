
let cardSum = 0;
let cards = []; //array list of cards
let hasBlackjack = false;
let isAlive = false;
let gameInitialized = true;
let message = "";
let startGame = true
let messageEl = document.getElementById("message-el");
let cardsEl = document.getElementById("cards-el");
let sumEl = document.getElementById("sum-el");
let playerEl = document.getElementById("player-el");

let player = {
  name: "Don S",
  chips: 145
};

playerEl.textContent = player.name + ": $" + player.chips; // Display player's name and chips

let randomNumber = 0;

//cardSum = cards[0] + cards[1]; // Calculate the initial sum of the cards

function getRandomCard() { 
  let tempRandomNumber = Math.floor(Math.random() * 13) + 1; // Generates a number between 1 and 13   
  
  if (tempRandomNumber === 1) {
    return 11; // Ace is counted as 11
  }
  else if (tempRandomNumber > 10) {
    return 10; // Face cards (Jack, Queen, King) are counted as 10
  }
  else {
    return tempRandomNumber; // Return the number as is for cards 2-10
  }
  
  console.log("Random card generated: " + tempRandomNumber);
  
} //getrandomCard() function ends

function getFirst2Cards() {
  // Generate two random cards between 2 and 11
  isAlive = true;
  startGame = false;
  let firstCard = getRandomCard() // Generates a random card between 2 and 11
  let secondCard = getRandomCard() // Generates a random card between 2 and 11
  cards = [firstCard, secondCard]; // Initialize the cards array with the two random cards
  cardSum = firstCard + secondCard; // Calculate the initial sum of the cards
  
  console.log("First card: " + firstCard + ", Second card: " + secondCard);
  console.log("Initial card sum: " + cardSum);
  renderGame(); // Call renderGame to update the display with the initial cards and sum
} // getFirst2Cards() function ends

/*function startGame() {
  playerEl.textContent = player.name + ": $" + player.chips; // Display player's name and chips
  renderGame(); // Initial render to display the starting state
}*/

function renderGame() {

    if (cardSum <= 20) {
        message = "Do you want to draw a new card?";
        messageEl.textContent = message;

        cardsEl.textContent = "Cards: "; // Reset cards display before appending new cards
         //cardsEl.textContent = "Cards: " + cards.join(" & ");
         for (let i = 0; i < cards.length; i++) {
          if (i === cards.length - 1) {
            cardsEl.textContent += cards[i]; // Do not add "&" after the last card
           } else {    
            cardsEl.textContent +=  cards[i] + " & ";
            }
          }
            
          console.log(cards);
          outOfGame = false;
      /*console.log("Do you want to draw a new card?");
      isAlive   = true; 
          console.log(isAlive);*/

          
    }

    else if (cardSum === 21) {
        hasBlackjack = true;
        isAlive = false;
        message = "Blackjack! You win!";
        messageEl.textContent = message;
         cardsEl.textContent = "Cards: " + cards.join(" & ");
         console.log(cards);
          outOfGame = true;

      /* console.log("Blackjack! You win!");
        hasBlackjack = true;
        isAlive = false;
            console.log(isAlive);
            console.log(hasBlackjack); */
    }
    else {
        hasBlackjack = false;
        isAlive = false;
        message = "Sorry, you lose. You are out of the game!";
        messageEl.textContent = message;
         cardsEl.textContent = "Cards: " + cards.join(" & ");
         console.log(cards);
        outOfGame = true;

      /* console.log("Sorry, you lose. You are out of the game!");
        isAlive = false;
        console.log(isAlive); */
    }   

    console.log(message);
   // cardSum.textContent = "Sum: " + cardSum;
    //cardsEl.textContent = "Cards: " + firstCard + " & " + secondCard;
    sumEl.textContent = "Sum: " + cardSum;
}

function newCard() {
  if (startGame === true) {
    messageEl.textContent = "Pls select 'Start Game' to play first!";
    return; // Exit the function if the game hasn't started
  }
    if (isAlive === true && hasBlackjack === false ) {
        let newCard = getRandomCard(); // Generates a random card between 2 and 11
        cards.push(newCard);        
        cardSum += newCard;
        //cardsEl.textContent += " & " + newCard; // Append the new card to the existing cards
        renderGame(); // Re-evaluate the game state
    }

      else if (isAlive === false && hasBlackjack === true){
      messageEl.textContent = "You already won. Pls select 'Start Game' to play another round."
      //renderGame();
    }
    
    else if (isAlive === false && hasBlackjack === false ) {
      messageEl.textContent = "You are out of the game. Pls select 'Start Game'."
      //renderGame();
    }
} 
