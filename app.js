const textDisplay = document.getElementById("text");
let currentPhrase = [];
let i = 0;
let j = 0;
let loopTime = 150;
let isDeleting = false;

const phrases = [
  "Hello, my name is Guillermo.",
  "Coding is fun.",
  "Enjoy your life.",
];

function loop() {
  setTimeout(loop, loopTime);
  if (i < phrases.length) {
    if (!isDeleting && j <= phrases[i].length) {
      currentPhrase.push(phrases[i][j]);
      j++;
      textDisplay.innerHTML = currentPhrase.join("");
    }
  }

  if (isDeleting && j <= phrases[i].length) {
    currentPhrase.pop();
    j--;
    textDisplay.innerHTML = currentPhrase.join("");
  }
  if (j === phrases[i].length) {
    isDeleting = true;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    currentPhrase = [];
    i++;
    if (i === phrases.length) {
      i = 0;
    }
  }
  console.log(i, j);
}

loop();
