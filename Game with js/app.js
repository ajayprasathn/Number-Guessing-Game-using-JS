function next() {
    window.location.href = "next.html";
}

if (window.location.pathname.includes("next.html")) {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);
    let lives = 10;

    const input = document.querySelector("input[type='number']");
    const submitBtn = document.getElementById("but2");
    const livesDisplay = document.getElementById("livesCount");

    livesDisplay.textContent = lives;

    submitBtn.addEventListener("click", () => {
        let guess = Number(input.value);

        if (!guess || guess < 1 || guess > 100) {
            alert("Please enter a number between 1 and 100.");
            return;
        }

        if (guess === randomNumber) {
            window.location.href = "win.html";
        } else {
            lives--;
            livesDisplay.textContent = lives;

            if (lives <= 0) {
                window.location.href = "loose.html";
            } else {
                if (guess < randomNumber) {
                    alert("Too low! Try a higher number.");
                } else {
                    alert("Too high! Try a lower number.");
                }
            }
        }
        input.value = "";
    });
}