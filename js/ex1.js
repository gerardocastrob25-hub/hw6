const houses = [
  { code: "ST", name: "Stark" },
  { code: "LA", name: "Lannister" },
  { code: "BA", name: "Baratheon" },
  { code: "TA", name: "Targaryen" }
];

const getCharacters = (houseCode) => {
  switch (houseCode) {
    case "ST": return ["Eddard", "Catelyn", "Robb", "Sansa", "Arya", "Jon Snow"];
    case "LA": return ["Tywin", "Cersei", "Jaime", "Tyrion"];
    case "BA": return ["Robert", "Stannis", "Renly"];
    case "TA": return ["Aerys", "Daenerys", "Viserys"];
    default: return [];
  }
};

// DOM references
const houseSelect = document.getElementById("house");
const list = document.getElementById("characters");

// 1) Fill the dropdown on load
houses.forEach(h => {
  const opt = document.createElement("option");
  opt.value = h.code;
  opt.textContent = h.name;
  houseSelect.appendChild(opt);
});

// 2) When selection changes, show characters
houseSelect.addEventListener("change", () => {
  list.innerHTML = ""; // clear
  const chars = getCharacters(houseSelect.value);
  chars.forEach(name => {
    const li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
  });
});
