const btn = document.getElementById("lang");
const frame = document.getElementById("frame");
let lang = "en";
btn.addEventListener("click", () => {
  lang = lang === "en" ? "hi" : "en";
  frame.src = `https://kundlighar.com/embed/nakshatra?lang=${lang}`;
  btn.textContent = lang === "en" ? "हिन्दी" : "English";
});
