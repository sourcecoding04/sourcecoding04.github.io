const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const discordButton = document.querySelector("#discord-copy");
const discordStatus = document.querySelector("#discord-status");

discordButton.addEventListener("click", async () => {
  const discordId = discordButton.dataset.discord;
  try {
    await navigator.clipboard.writeText(discordId);
    discordStatus.textContent = "Copied!";
  } catch {
    discordStatus.textContent = discordId;
  }
  window.setTimeout(() => {
    discordStatus.textContent = "⧉";
  }, 1800);
});
