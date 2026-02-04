const rapunzel = document.getElementById("rapunzel");
const heart = document.getElementById("heart");
const message = document.getElementById("message");

rapunzel.addEventListener("click", () => {
  heart.classList.remove("hidden");
  message.classList.remove("hidden");
});
