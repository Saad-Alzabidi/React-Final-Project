export const choices = ["rock", "paper", "scissors"];

export function getComputerChoice() {
  const idx = Math.floor(Math.random() * choices.length);
  return choices[idx];
}

export function getResult(player, computer) {
  if (!player || !computer) return "";
  if (player === computer) return "tie";

  const wins =
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper");

  return wins ? "win" : "lose";
}

export function prettyChoice(choice) {
  if (!choice) return "";
  return choice.charAt(0).toUpperCase() + choice.slice(1);
}