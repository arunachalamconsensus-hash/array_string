let words = [];
const result = document.getElementById("result");

function getWords() {
  const input = document.getElementById("words").value;
  words = input.split(",").map(word => word.trim());
}

function display(msg) {
  result.innerHTML = msg;
}

function sortWords() {
  getWords();
  const sorted = words.sort();
  display("Sorted: " + sorted.join(", "));
}

function reverseWords() {
  getWords();
  const reversed = words.reverse();
  display("Reversed: " + reversed.join(", "));
}

function toUpper() {
  getWords();
  const upper = words.map(w => w.toUpperCase());
  display("Uppercase: " + upper.join(", "));
}

function longestWord() {
  getWords();
  const longest = words.reduce((a, b) => a.length >= b.length ? a : b);
  display("Longest Word: " + longest);
}

function shortestWord() {
  getWords();
  const shortest = words.reduce((a, b) => a.length <= b.length ? a : b);
  display("Shortest Word: " + shortest);
}

function startsWithChar() {
    getWords();
    const char = document.getElementById("startChar").value.trim().toLowerCase();
    if (char.length === 1 && /[a-z]/i.test(char)) {
      const filtered = words.filter(w => w.toLowerCase().startsWith(char));
      display(`Words starting with "${char}": ` + filtered.join(", "));
    } else {
      display("Enter a valid single character.");
    }
  }


function filterLength() {
  getWords();
  const length = Number(document.getElementById("lengthValue").value);
  if (!isNaN(length)) {
    const filtered = words.filter(w => w.length > length);
    display("Words longer than " + length + ": " + filtered.join(", "));
  } else {
    display("Enter a valid number for length.");
  }
}
