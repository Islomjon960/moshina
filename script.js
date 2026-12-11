function modelTanlash(modelNomi) {
let modelSelect = document.getElementById("model");
modelSelect.value = modelNomi;
alert(modelNomi + " tanlandi. Pastdagi ariza formasiga o'tishingiz mumkin.");
}
let forma = document.getElementById("forma");
forma.addEventListener("submit", function(e) {
e.preventDefault();
let shahar = document.getElementById("shahar").value;
let model = document.getElementById("model").value;
let ism = document.getElementById("ism").value;
let natija = document.getElementById("natija");
natija.innerText = ism + ", " + shahar + " filiali bo'yicha " + model + " uchun arizangiz qabul qilindi.";
forma.reset();
});