// ==========================
// 📦 DADOS (carregados via fetch)
// ==========================
let data = null;

// ==========================
// 🚀 INIT (carrega JSON)
// ==========================
export async function initGenerator() {
  const response = await fetch("./data/characterData.json");
  const json = await response.json();
  data = json.categories; 
  console.log("DATA CARREGADA:", data);
}


// ==========================
// 🎲 UTILIDADES
// ==========================
function weightedRandom(list) {
  if (!list || list.length === 0) return null;

  const total = list.reduce((sum, i) => sum + (i.weight || 1), 0);
  let r = Math.random() * total;

  for (const item of list) {
    r -= item.weight || 1;
    if (r <= 0) return item;
  }

  return list[0];
}

function randomPick(list, count = 1) {
  if (!list) return [];

  return [...list]
    .sort(() => 0.5 - Math.random())
    .slice(0, count);
}


// ==========================
// 🧠 GERADOR
// ==========================
export function generateCharacter() {
  if (!data) {
    throw new Error("Dados não carregados ainda!");
  }

  const race = weightedRandom(data.race);
  const charClass = weightedRandom(data.class);

  const validSubclasses = (data.subclass || []).filter(s =>
    s.class.includes(charClass.id)
  );

  const subclass = weightedRandom(validSubclasses);
  const appearanceDetails = data.appearance_details;

    const detailedAppearance = {
        height: weightedRandom(appearanceDetails.height),
        build: weightedRandom(appearanceDetails.build),
        hair: weightedRandom(appearanceDetails.hair),
        eyes: weightedRandom(appearanceDetails.eyes),
        face: weightedRandom(appearanceDetails.face),
        clothing: weightedRandom(appearanceDetails.clothing),
        marks: weightedRandom(appearanceDetails.marks),
        aura: weightedRandom(appearanceDetails.aura)
    };

  return {
    race,
    class: charClass,
    subclass,
    archetype: weightedRandom(data.archetype),
    background: weightedRandom(data.background),
    personality: randomPick(data.personality, 2),
    virtue: weightedRandom(data.virtues),
    flaw: weightedRandom(data.flaws),
    motivation: weightedRandom(data.motivation),
    weapon: weightedRandom(data.weapon),
    equipment: weightedRandom(data.equipment),
    alignment: weightedRandom(data.alignment),
    appearance: weightedRandom(data.appearance),
    appearanceDetails: detailedAppearance,
    twist: weightedRandom(data.twist)
  };
}


// ==========================
// 📝 NARRATIVA
// ==========================
export function generateNarrative(char) {
  const traits = char.personality.map(t => t.label).join(" e ");

  return `
${char.race?.label} ${char.class?.label}${char.subclass ? ` (${char.subclass.label})` : ""}

Um ${char.archetype?.label.toLowerCase()}, originalmente ${char.background?.label}.

De personalidade ${traits}, guiado por ${char.virtue?.label} mas marcado por ${char.flaw?.label}.

Alinhamento: ${char.alignment?.label}.

Busca ${char.motivation?.label}, empunhando ${char.weapon?.label} e carregando ${char.equipment?.label}.

Sua aparência é ${char.appearance?.label}.

Segredo: ${char.twist?.label}.
`;
}

export function describeAppearance(a) {
  return `
${a.height.label} e de porte ${a.build.label}, possui ${a.hair.label} e ${a.eyes.label}.
Seu ${a.face.label} é difícil de ignorar.

Veste ${a.clothing.label}, e carrega ${a.marks.label}.

Há também ${a.aura.label} que o cerca.
`;
}