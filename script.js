const click = document.getElementById("click");
const jsConfetti = new JSConfetti();
click.addEventListener("click", () => {
  jsConfetti.addConfetti({
    emojis: ['🌹','💵'],
    emojiSize: 80,
    confettiNumber: 50,
  });
});
