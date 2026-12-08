const luckMessages = [
  "Makaka 4.0 ka sa WEBPROG",
  "Malamalasin score mo sa exam",
  "Sa Jollibee mo makikita yung DA ONE ng buhay mo",
  "Kapag tumaya ka ngayon, gagastos ka",
  "Itim ang makikita mo kapag pumikit ka",
  "Mahuhulog sa MRT/LRT Iphone 17 Pro mo",
  "Pagkagising mo may Claude Pro ka na for 1 year"
];

const messageElement = document.querySelector("#luck-message");
const generateButton = document.querySelector("#generate-luck");

generateButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * luckMessages.length);
  messageElement.textContent = luckMessages[randomIndex];
});
  