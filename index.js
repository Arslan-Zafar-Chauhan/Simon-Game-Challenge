// Array of possible button colors in the game
var buttonColors = ["red", "blue", "green", "yellow"];

// Empty array to store the random game sequence
var gamePattern = [];

// Empty array to store the user's clicked pattern
var userClickedPattern = [];

// Boolean to track if the game has started
var started = false;

// Keep track of the current level
var level = 0;

// Detect a keypress to start the game
document.addEventListener("keypress", function() {
  if (!started) { 
    // Change the title when the game starts
    document.querySelector("h1").textContent = "Level " + level;
    nextSequence(); // Generate the first sequence
    started = true; // Mark game as started
  }
});

// Add event listeners to each color button
for (var i = 0; i < buttonColors.length; i++) {
  var color = buttonColors[i];
  document.getElementById(color).addEventListener("click", function() {
    // "this" refers to the button that was clicked
    var userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);

    playSound(userChosenColor);  // Play the sound for the chosen color
    animatePress(userChosenColor); // Animate the button press

    checkAnswer(userClickedPattern.length - 1); // Check the user’s answer
  });
}

// Function to check if user’s click matches the game sequence
function checkAnswer(currentLevel) {
  if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
    // If the user clicked the correct color
    if (userClickedPattern.length === gamePattern.length) {
      // If the user has finished the current sequence, move to the next
      setTimeout(function() {
        nextSequence();
      }, 1000);
    }
  } else {
    // If the user clicked the wrong color
    playSound("wrong"); // Play wrong sound
    document.querySelector("body").classList.add("game-over"); // Flash red screen

    // Change title text
    document.querySelector("h1").textContent = "Game Over, Press Any Key to Restart";

    setTimeout(function() {
      document.querySelector("body").classList.remove("game-over");
    }, 200);

    startOver(); // Reset the game
  }
}

// Function to generate the next step in the sequence
function nextSequence() {
  userClickedPattern = []; // Reset user's clicks for the new round
  level++; // Increase level
  document.querySelector("h1").textContent = "Level " + level; // Update title

  var randomNumber = Math.floor(Math.random() * 4); // Random number 0-3
  var randomChosenColor = buttonColors[randomNumber]; // Pick a random color
  gamePattern.push(randomChosenColor); // Add to the game pattern

  // Flash the chosen button
  var chosenButton = document.getElementById(randomChosenColor);
  chosenButton.classList.add("flash");
  setTimeout(function() {
    chosenButton.classList.remove("flash");
  }, 200);

  playSound(randomChosenColor); // Play the sound
}

// Function to animate button when clicked
function animatePress(currentColor) {
  var activeButton = document.getElementById(currentColor);
  activeButton.classList.add("pressed"); // Add pressed effect
  setTimeout(function() {
    activeButton.classList.remove("pressed");
  }, 100);
}

// Function to play sounds
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();
}

// Function to reset the game after Game Over
function startOver() {
  level = 0;        // Reset level
  gamePattern = []; // Clear game pattern
  started = false;  // Set game as not started
}
