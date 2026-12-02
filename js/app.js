const contactform = document.getElementById("contactform");


const name = document.getElementById("nameInput");
const adress = document.getElementById("adressInput");
const phone = document.getElementById("phoneInput");

const nameError = document.getElementById("nameError");
const adressError = document.getElementById("adressError");
const phoneError = document.getElementById("phoneError");

const acord = document.getElementById("acord");
const submitbtn = document.getElementById("submitbtn");

const result = document.getElementById("result");

acord.addEventListener("change", function() {
    submitbtn.disabled = !acord.checked;
});


function verification (input,error,valid,message) {
    if (valid) {
        input.classList.remove("invalid");
        error.style.display = "none";
    } else {
        input.classList.add("invalid");
        error.textContent = message;
        error.style.display = "block";
    }

    return valid;
}

function suntCifre(text) {
    for (let i = 0; i < text.length; i++) {
        if (!"0123456789".includes(text[i])) {
            return false;
        }
    }
    return true;
}


submitbtn.addEventListener("click", function () {
    const name = nameInput.value.trim();
    const adress = adressInput.value.trim();
    const phone = phoneInput.value.trim();

    const nameOk = verification(
        nameInput, nameError,
        name.length >= 3,
        "Numele trebuie să aibă cel puțin 3 litere"
    );

    const adressOk = verification(
        adressInput, adressError,
        adress.length >= 10,
        "Adresa trebuie să aibă cel puțin 10 caractere"
    );

    const phoneOk = verification(
        phoneInput, phoneError,
        phone.length == 9 && suntCifre(phone),
        "Telefonul are 9 cifre, de ex. 060123456"
    );

        if (nameOk && adressOk && phoneOk) {
        contactform.style.display = "none";
        document.getElementById("finalMessage").textContent = name + ", pizza ajunge în 40 de minute.";
        result.style.display = "block";
    }
});