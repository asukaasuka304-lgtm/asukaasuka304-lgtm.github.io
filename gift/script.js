var answer = 5;

function checkAnswer() {
    var guess = document.getElementById("guess").value;
    if (guess == answer) {
        document.getElementById("result").innerHTML =
        "Correct! Merry Christmas!";
    } else {
        document.getElementById("result").innerHTML =
        "Wrong! Try again!";
    }

}
