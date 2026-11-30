// null = blokkert rute, bokstav = fasit for den ruten
const brett = [
    ["rød", "rød", "rød", "rød", null, "rød", "rød", "rød", "rød", "rød", null, "rød", "rød", null, null],
    ["rød", "rød", "rød", null, "L", null, "rød", "rød", null, null, "R", null, null, "N", "E"],
    ["rød", "rød", null, "F", "A", "S", "E", null, "K", "L", "A", "S", "S", "E", "N"],
    ["rød", "rød", null, "Ø", "M", "T", null, "K", "R", "A", "M", "P", "U", "S", null],
    ["rød", "rød", null, "D", null, "J", "O", "L", "A", "B", "L", "O", "T", null, "A"],
    [null, "B", "E", "T", "L", "E", "H", "E", "M", null, "E", "R", "R", "O", "R"],
    ["rød", null, "S", "E", null, "R", "O", "M", null, "M", null, "T", "E", "L", "T"],
    ["rød", "rød", "E", null, "G", "N", "I", "E", "N", "E", null, null, null, "E", "I"],
    ["rød", null, "L", "E", "G", "E", null, "N", "I", "L", "E", "N", null, null, "G"],
    ["rød", "rød", "rød", "rød", "rød", null, "A", "T", null, "K", "N", "O", "T", "E", "rød"],
    ["rød", "rød", "rød", "rød", "rød", null, "G", "I", null, null, "G", "E", "N", "rød", "rød"],
    ["rød", "rød", "rød", "rød", null, "M", "A", "N", "G", "O", "E", "N", "rød", "rød", "rød"],
    ["rød", "rød", "rød", "rød", null, "U", "V", null, "U", "R", "L", "rød", "rød", "rød", "rød"],
    ["rød", "rød", "rød", "rød", "rød", null, "E", "I", "D", "rød", "rød", "rød", "rød", "rød", "rød"],
];

const kluer = {
    "0-4": "Gave til Jesus",
    "0-10": "Falle",
    "0-13": "Odde",
    "0-14": "Tallord",
    "1-3": "Gjorde Maria i Betlehem",
    "1-5": "Veiviser",
    "1-8": "Snø-konsistens",
    "1-9": "Arbeids-rom",
    "1-11": "Idrett",
    "1-12": "Fase/ Klage",
    "2-2": "Periode",
    "2-7": "Elev-gruppen/ Frukt",
    "3-2": "Kjærlig",
    "3-6": "Djevelsk nisse/ Ship...!",
    "3-14": "Gøyal",
    "4-13": "Donalds nevø",
    "4-4": "Hedensk feiring",
    "4-2": "Transport-dyr",
    "5-0": "Bibelsk by",
    "5-9": "Feil-melding/ Drikk",
    "6-1": "Øyne",
    "6-4": "Mangel-vare i Betlehem",
    "6-8": "Antall katte-liv",
    "6-10": "Turbolig",
    "7-3": "Gjerrige/ Drikk",
    "7-12": "Ikke",
    "7-11": "Enkelte",
    "7-3": "Gjerrige",
    "7-10": "Er Gabriel",
    "8-1": "Doktor",
    "8-6": "Stor elv/ Sukkulent",
    "8-12": "Tennessee",
    "8-13": "Eulers tall",
    "9-5": "Krøllalfa",
    "9-8": "Fikle",
    "10-5": "Overrekke/μ",
    "10-8": "Rettmessig far",
    "10-9": "Arvestoff/ Tresort",
    "11-4": "Frukten",
    "12-4": "Type stråling",
    "12-7": "Nett-adresse",
    "13-5": "Høytid",    
    // "rad-kolonne": "kluetekst"
};


function lagBrett() {
    const container = document.getElementById("kryssord-brett");
    container.innerHTML = "";

    brett.forEach((rad, radIndex) => {
        rad.forEach((celle, kolonneIndex) => {
            const nøkkel = radIndex + "-" + kolonneIndex;
            if (celle === "rød") {
                const rødRute = document.createElement("div");
                rødRute.className = "rod-rute";
                container.appendChild(rødRute);

            } else if (celle === null && kluer[nøkkel]) {
                // Blokkert rute MED klue-tekst
                const klueRute = document.createElement("div");
                klueRute.className = "klue-rute";
                klueRute.textContent = kluer[nøkkel];
                container.appendChild(klueRute);

            } else if (celle === null) {
                // Blokkert rute UTEN klue (vanlig svart)
                const blokkert = document.createElement("div");
                blokkert.className = "blokkert";
                container.appendChild(blokkert);

            } else {
                // Vanlig bokstavrute
                const rute = document.createElement("input");
                rute.type = "text";
                rute.maxLength = 1;
                rute.className = "rute";
                rute.dataset.rad = radIndex;
                rute.dataset.kolonne = kolonneIndex;
                rute.dataset.fasit = celle;
                container.appendChild(rute);
            }
        });
    });
}


document.addEventListener("input", function(e) {
    if (!e.target.classList.contains("rute")) return;

    const rad = parseInt(e.target.dataset.rad);
    const kolonne = parseInt(e.target.dataset.kolonne);

    // Finn neste rute til høyre
    const nesteRute = document.querySelector(
        `.rute[data-rad="${rad}"][data-kolonne="${kolonne + 1}"]`
    );

    if (nesteRute && e.target.value !== "") {
        nesteRute.focus();
    }
});

document.addEventListener("keydown", function(e) {
    if (!e.target.classList.contains("rute")) return;

    const retninger = {
        ArrowRight: [0, 1],
        ArrowLeft: [0, -1],
        ArrowDown: [1, 0],
        ArrowUp: [-1, 0]
    };

    const retning = retninger[e.key];
    if (!retning) return;

    e.preventDefault(); // hindrer at siden scroller eller markøren flytter seg i ruten

    let rad = parseInt(e.target.dataset.rad);
    let kolonne = parseInt(e.target.dataset.kolonne);

    // Gå i valgt retning til vi finner en rute man kan skrive i
    while (true) {
        rad += retning[0];
        kolonne += retning[1];

        // Stopp hvis vi går utenfor brettet
        if (rad < 0 || rad >= brett.length || kolonne < 0 || kolonne >= brett[0].length) return;

        const neste = document.querySelector(
            `.rute[data-rad="${rad}"][data-kolonne="${kolonne}"]`
        );

        if (neste) {
            neste.focus();
            return;
        }
    }
});

document.addEventListener("focusin", function(e) {
    if (e.target.classList.contains("rute")) e.target.select();
});

document.addEventListener("keydown", function(e) {
    if (e.key !== "Backspace") return;
    if (!e.target.classList.contains("rute")) return;
    if (e.target.value !== "") return; // ruten har en bokstav, la Backspace slette den som vanlig

    e.preventDefault();

    const rad = parseInt(e.target.dataset.rad);
    let kolonne = parseInt(e.target.dataset.kolonne);

    // Gå mot venstre i samme rad til vi finner en rute man kan skrive i
    while (kolonne > 0) {
        kolonne--;

        const forrige = document.querySelector(
            `.rute[data-rad="${rad}"][data-kolonne="${kolonne}"]`
        );

        if (forrige) {
            forrige.focus();
            return;
        }
    }
});


function sjekkKryssord() {
    const ruter = document.querySelectorAll(".rute");
    let alleRiktige = true;

    ruter.forEach(rute => {
        const brukerSvar = rute.value.toUpperCase();
        const fasit = rute.dataset.fasit;

        if (brukerSvar === fasit) {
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


lagBrett(); // kjør funksjonen når siden lastes