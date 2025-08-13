# Number Guessing Game

A simple web-based **Guess the Number** game where the player tries to guess a number between 1 and 100 within 10 attempts.

## 🎮 How to Play

1. Click the **Start** button on the main page (`index.html`).
2. You will be redirected to the gameplay page (`next.html`).
3. The computer randomly selects a number between **1 and 100**.
4. You have **10 lives** (attempts) to guess the correct number.
5. Enter your guess in the input box and click the **Submit** button:
   - If your guess matches the number → you win (`win.html`).
   - If it's too low → you’ll get a hint to choose a higher number.
   - If it's too high → you’ll be told to choose a lower number.
   - If you lose all lives → you’ll be redirected to the **lose** page (`loose.html`).

## 📂 Project Structure



index.html → Main landing/start page
next.html → Game play page
win.html → Screen shown when you win
loose.html → Screen shown when you lose
app.js → JavaScript game logic
style.css → Styles for pages
image/hl.webp → Background image used in the game




## 🛠 How to Run Locally

1. Download or clone this repository.
2. Make sure all files are in a single folder with the correct structure.
3. Open `index.html` in your browser to start the game.

## 💡 Customization

- Modify `style.css` to change the game’s look and colors.
- Change the `lives` value in `app.js` to give more or fewer attempts.
- Adjust background images or text as you like.

## 🤝 Contribution

Feel free to fork this repository, make changes, and submit pull requests for improvements.

---

**Made with ❤ using HTML, CSS, and JavaScript**
