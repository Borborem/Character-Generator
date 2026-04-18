import {
  initGenerator,
  generateCharacter,
  generateNarrative,
  describeAppearance
  
} from "./src/generator.js";

const button = document.getElementById("generateBtn");
const card = document.getElementById("card");

await initGenerator();

button.addEventListener("click", () => {
  const char = generateCharacter();

 document.getElementById("subtitle").textContent =
  char.archetype?.label || "Desconhecido";

document.getElementById("background").textContent =
  char.background?.label || "Origem desconhecida";

document.getElementById("personality").textContent =
  char.personality?.map(p => p.label).join(", ") || "-";

document.getElementById("motivation").textContent =
  char.motivation?.label || "-";

document.getElementById("equipment").textContent =
  `${char.weapon?.label || ""} ${char.equipment?.label ? "+ " + char.equipment.label : ""}`;

document.getElementById("twist").textContent =
  char.twist?.label || "Nenhum segredo conhecido";
document.getElementById("appearance").textContent =
  describeAppearance(char.appearanceDetails);

document.getElementById("narrative").textContent =
  generateNarrative(char);

  card.classList.remove("hidden");
});