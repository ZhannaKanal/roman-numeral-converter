const convertBtn = document.getElementById("convert-btn");
const number = document.getElementById("number");
const output = document.getElementById("output");

function note() {
  if (number.value.trim() === "") {
    output.innerText = "Please enter a valid number";
    return;
  }

  const num = Number(number.value);

  if (num < 1) {
    output.innerText = "Please enter a number greater than or equal to 1";
  } else if (num >= 4000) {
    output.innerText = "Please enter a number less than or equal to 3999";
  } else {
    output.innerText = convertToRoman(num);
  }
}

function convertToRoman(num) {
  const roman = [
    ["M", 1000],
    ["CM", 900],
    ["D", 500],
    ["CD", 400],
    ["C", 100],
    ["XC", 90],
    ["L", 50],
    ["XL", 40],
    ["X", 10],
    ["IX", 9],
    ["V", 5],
    ["IV", 4],
    ["I", 1]
  ];

  let result = "";

  for (let [letter, value] of roman) {
    while (num >= value) {
      result += letter;
      num -= value;
    }
  }

  return result;
}

convertBtn.addEventListener("click", note);
