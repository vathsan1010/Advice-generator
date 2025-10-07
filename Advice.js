const adviceId = document.querySelector(".advice-id");
const adviceText = document.querySelector(".advice-text");
const diceBtn = document.querySelector(".dice-btn");

const getAdvice = async () => {
  try {
     diceBtn.classList.add('dice-roll');
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    console.log("Response from the Api", data);
    const { id, advice } = data.slip;
    adviceId.textContent = `ADVICE #${id}`;
    adviceText.textContent = `“${advice}”`;
  } catch (err) {
    console.log("Failed to fetch", err);
  }
};

diceBtn.addEventListener('animationend', () => {
  diceBtn.classList.remove('dice-roll');
});

// Trigger advice fetch (and animation) on click
diceBtn.addEventListener('click', getAdvice);
