const contactform = document.getElementById("contactform");
const result = document.getElementById("result");

const name = document.getElementById("name");
const adress = document.getElementById("adresa");
const phone = document.getElementById("telefon");

const nameError = document.getElementById("nameError");
const adressError = document.getElementById("adressError");
const phoneError = document.getElementById("phoneError");

const acord = document.getElementById("acord");
const submitbtn = document.getElementById("submitbtn");


acord.addEventListener("change", function() {
    submitbtn.disabled = !acord.checked;
});


function verification 