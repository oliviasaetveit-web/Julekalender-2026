const brett13 = [
    ["S", "K", "J", "E", "G", "G", "E", "T", "rød", "rød", "rød", "rød"],
    ["A", "L", "V", "E", "F", "A", "M", "I", "L", "I", "E", "rød"],
    ["F", "I", "S", "K", "E", "T", "U", "R", "rød", "rød", "rød", "rød"],
    ["R", "O", "N", "N", "Y", "rød", "rød", "rød", "rød", "rød", "rød", "rød"],
    ["A", "L", "F", "rød", "rød", "rød", "rød", "rød", "rød", "rød", "rød", "rød"],
    ["N", "I", "D", "A", "R", "O", "S", "D", "O", "M", "E", "N"]
];


function lagBrett() {
    const container = document.getElementById("julenotter-brett");
    container.innerHTML = "";

    brett13.forEach((rad, radIndex) => {
        // Finn første rute i raden som ikke er rød
        const forsteIndex = rad.findIndex(celle => celle !== "rød");

        rad.forEach((celle, kolonneIndex) => {
            if (celle === "rød") {
                const rødRute = document.createElement("div");
                rødRute.className = "rod-rute";
                container.appendChild(rødRute);
                return;
            }

            const rute = document.createElement("input");
            rute.type = "text";
            rute.maxLength = 1;
            rute.className = kolonneIndex === forsteIndex ? "gul-rute" : "rute";
            rute.dataset.rad = radIndex;
            rute.dataset.kolonne = kolonneIndex;
            rute.dataset.fasit = celle;
            container.appendChild(rute);
        });
    });
}

document.addEventListener("input", function (e) {
    if (!e.target.matches(".rute, .gul-rute")) return;

    const rad = parseInt(e.target.dataset.rad);
    const kolonne = parseInt(e.target.dataset.kolonne);

    const nesteRute = document.querySelector(
        `.rute[data-rad="${rad}"][data-kolonne="${kolonne + 1}"],
         .gul-rute[data-rad="${rad}"][data-kolonne="${kolonne + 1}"]`
    );

    if (nesteRute && e.target.value !== "") {
        nesteRute.focus();
    }
});

function sjekkJulenøtter() {
    const ruter = document.querySelectorAll(".rute, .gul-rute");
    let alleRiktige = true;

    ruter.forEach(rute => {
        const brukerSvar = rute.value.toUpperCase();

        if (brukerSvar === rute.dataset.fasit) {
            rute.classList.add("riktig");
            rute.classList.remove("feil");
        } else {
            rute.classList.add("feil");
            rute.classList.remove("riktig");
            alleRiktige = false;
        }
    });

    if (alleRiktige) {
        alert("Gratulerer, alt er riktig! 🎉");
    }
}

function lagNummer() {
    const kolonne = document.getElementById("nummer-kolonne");
    kolonne.innerHTML = "";

    brett13.forEach((rad, radIndex) => {
        const nummer = document.createElement("div");
        nummer.className = "rad-nummer";
        nummer.textContent = (radIndex + 1) + ")";
        kolonne.appendChild(nummer);
    });
}

document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    if (e.target.id === "sjekkKnapp") return;

    sjekkJulenøtter();
});

lagBrett();
lagNummer();
