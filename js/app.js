const formular = document.getElementById("formular");

const nameInput = document.getElementById("nameInput");
const adresaInput = document.getElementById("adresaInput");
const telefonInput = document.getElementById("telefonInput");

const acord = document.getElementById("acord");
const submitbtn = document.getElementById("submitbtn");


acord.addEventListener("change", function() {
    submitbtn.disabled = !acord.checked;
});