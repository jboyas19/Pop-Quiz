// score variable
let score = 0;

// QUESTION 1
let answer1 = prompt(
  "1) What language runs in the browser?\nA) Java\nB) JavaScript"
);

if (answer1 === "B" || answer1 === "b") {
  alert("Correct!");
  score = score + 1;
} else if (answer1 === "A" || answer1 === "a") {
  alert("Wrong!");
} else {
  alert("Invalid answer");
}


// QUESTION 2
let answer2 = prompt(
  "2) Which tag connects JavaScript to HTML?\nA) <script>\nB) <style>"
);

if (answer2 === "A" || answer2 === "a") {
  alert("Correct!");
  score = score + 1;
} else if (answer2 === "B" || answer2 === "b") {
  alert("Wrong!");
} else {
  alert("Invalid answer");
}


// QUESTION 3
let answer3 = prompt(
  "3) Which one is a JavaScript variable?\nA) let score\nB) score=let"
);

if (answer3 === "A" || answer3 === "a") {
  alert("Correct!");
  score = score + 1;
} else if (answer3 === "B" || answer3 === "b") {
  alert("Wrong!");
} else {
  alert("Invalid answer");
}


// RESULTS
if (score === 0) {
  alert("You got 0 correct. Try again.");
} else if (score === 3) {
  alert("Perfect! You got all correct.");
} else {
  alert("You got some correct! Score: " + score);
}