const countryList = [
  "Afghanistan","Albania","Algeria","Andorra","Angola",
  "Anguilla","Antarctica","Antigua-and-Barbuda","Argentina",
  "Armenia","Aruba","Australia","Austria","Azerbaijan"
];

const input = document.getElementById("country");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", () => {
  const text = input.value.trim().toLowerCase();
  suggestions.innerHTML = "";
  if (!text) return;

  countryList
    .filter(name => name.toLowerCase().startsWith(text))
    .forEach(name => {
      const div = document.createElement("div");
      div.textContent = name;
      div.className = "suggestion";
      div.addEventListener("click", () => {
        input.value = name;
        suggestions.innerHTML = "";
      });
      suggestions.appendChild(div);
    });
});
