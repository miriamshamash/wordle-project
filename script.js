// list of possible answer words
const WORD_BANK = [
  "CRANE","SLATE","PLANT","MONEY","GRACE",
  "BRICK","SHARE","CLOUD","TRAIN","SHEEP",
  "ALERT","PHONE","LIGHT","SPICE","GHOST",
  "BREAD","STONE","HONEY","DANCE","PAINT",
  "SMILE","WORLD","FROST","KNIFE","JUICE",
  "CHAIR","WATER","RIVER","SOUND","HEART"
];

const GREEN = "#89e081";
const YELLOW = "#ffff52";
const GREY = "#b4c2ca";

// pick random answer from list
function pickAnswer() {
  const index = Math.floor(Math.random() * WORD_BANK.length);
  return WORD_BANK[index];
}

// get all needed elements
function getElements() {
  return {
    btn: document.getElementById("checkBtn"),
    guessBox: document.getElementById("guessBox"),
    playAgainBtn: document.getElementById("playAgainBtn")
  };
}

// clean guess text
function getGuessText(guessBox) {
  return guessBox.value.trim().toUpperCase();
}

// check valid guess
function isValidGuess(guess) {
  return guess.length === 5;
}

// place letters into row
function placeGuessInRow(rowNumber, guess) {
  const row = document.querySelector(".row" + rowNumber);
  const tiles = row.querySelectorAll(".tile");

  for (let i = 0; i < 5; i++) {
    tiles[i].textContent = guess[i];
  }

  return tiles;
}

// color logic
function getColors(guess, answer) {
  let colors = [GREY, GREY, GREY, GREY, GREY];
  let answerArr = answer.split("");

  // green pass
  for (let i = 0; i < 5; i++) {
    if (guess[i] === answerArr[i]) {
      colors[i] = GREEN;
      answerArr[i] = null;
    }
  }

  // yellow pass
  for (let i = 0; i < 5; i++) {
    if (colors[i] === GREEN) continue;

    let index = answerArr.indexOf(guess[i]);
    if (index !== -1) {
      colors[i] = YELLOW;
      answerArr[index] = null;
    }
  }

  return colors;
}

// apply colors to tiles
function colorTiles(tiles, colors) {
  for (let i = 0; i < 5; i++) {
    tiles[i].style.background = colors[i];
    tiles[i].style.color = "white";
  }
}

// color keyboard keys
function colorKeyboard(guess, colors) {
  const keys = document.querySelectorAll(".key");

  for (let i = 0; i < guess.length; i++) {
    let letter = guess[i];
    let color = colors[i];

    for (let j = 0; j < keys.length; j++) {
      if (keys[j].textContent === letter) {
        keys[j].style.background = color;
        keys[j].style.color = "white";
      }
    }
  }
}

// clear input
function clearGuessBox(box) {
  box.value = "";
}

// end game state
function endGame(state, els) {
  state.gameOver = true;
  els.btn.disabled = true;
  els.guessBox.disabled = true;
  els.playAgainBtn.style.display = "block";
}

// restart button
function setupPlayAgain(els) {
  els.playAgainBtn.addEventListener("click", function () {
    location.reload();
  });
}

// button logic
function setupCheckButton(state, els) {
  els.btn.addEventListener("click", function () {
    if (state.gameOver) return;

    const guess = getGuessText(els.guessBox);

    if (!isValidGuess(guess)) {
      alert("Enter a 5 letter word");
      return;
    }

    const tiles = placeGuessInRow(state.tries, guess);

    let colors = getColors(guess, state.answer);
    colorTiles(tiles, colors);
    colorKeyboard(guess, colors);

    clearGuessBox(els.guessBox);

    // win check
    if (guess === state.answer) {
      alert("You got it!");
      endGame(state, els);
      return;
    }

    state.tries++;

    if (state.tries > state.maxTries) {
      alert("Game over. Answer was: " + state.answer);
      endGame(state, els);
    }
  });
}

// main game setup
function main() {
  const answer = pickAnswer();
  console.log("Answer:", answer);

  const state = {
    answer: answer,
    tries: 1,
    maxTries: 6,
    gameOver: false
  };

  const els = getElements();

  setupPlayAgain(els);
  setupCheckButton(state, els);
}

// start game
main();