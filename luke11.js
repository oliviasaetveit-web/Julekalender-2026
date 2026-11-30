// null = blokkert rute, bokstav = fasit for den ruten
const brett11 = [
    ["rød", null, null, null, null, null, "P", "I", null, "E", "M", "U", null],
    [null,"K", "A", "S", "P", "A", "R", null, "A", "P", null, "N", "I"],
    ["rød", null, "K", "R", "E", "M", null, "J", "U", "L", "E", "N", null],
    [null, "L", "E", null, "P", "M", "S", null, null, "E", "N", "I", "G"],
    ["rød", "Å", null, "S", "P", "E", "I", "L", "E", "G", "G", null, "R"],
    [null, "V", "I", "T", "E", null, "T", "U", "L", "L", "E", "T", "E"],
    [null, "E", "S", null, "R", null, "T", "E", null, "Ø", "L", null, "S"],
    ["rød", null, "P", "A", "K", "K", "E", null, "A", "G", null, "O", "K"],
    ["rød", null, "O", "L", "A", "V", null, "U", "N", "G", "E", "R", null],
    ["rød", null, "S", "V", "K",null, "E", "L", "G", null, null, "K", "U"],
    [null, "B", "E", null, "E", "T", "T", "E", "R", "P", "Å", null, "G"],
    ["rød", "A", null, "O", "B", "O", null, null, "E", "K", "K", "E", "L"],
    ["rød", "R", null, "M", "Y", "R", "R", "A", null, null, "E", "I", "E"],
    [null, "T", "R", "O", null, "E", "U", null, null, "G", "R", "A", "N"],
];

const kluer11 = {
    "0-1": "Temperatur- enhet",
    "0-2": "Vinter- aktivitet",
    "0-3": "Den eldre",
    "0-4": "Verdens største finnes i Bergen",
    "0-5": "3.14 / Reklame / Gi melk",
    "0-8": "Fugl / Drikk / Gull",
    "0-12": "En Lindell (venstre, nedover)",
    "1-0": "Vis mann",
    "1-7": "Politisk parti",
    "1-10": "Antall katteliv / Er Gabriel",
    "2-1": "Multe__ / Oppholds- sted for nissen",
    "2-6": "Hater Grinchen / Gjøre på stol",
    "2-12": "Språk",
    "3-0": "Humre",
    "3-3": "Månedlig ubehag/ Helgen",
    "3-7": "Hodeplagg",
    "3-8": "Samstemt/ Strøm", 
    "4-2": "Frokost- mat / Førstehjelp- utstyr",
    "4-11": "Raduis",
    "5-0": "Kunne",
    "5-5": "Køddete",
    "6-0": "Spania",
    "6-3": "Fe",
    "6-5": "Avkok / 1000 Volt",
    "6-8": "Brygg / Endre mening",
    "6-11": "Slit",
    "7-1": "Under treet",
    "7-7": "Sølv/ Hyle",
    "7-10": "Greit",
    "8-1": "Kongens bestefar",
    "8-6": "Barn / Art.",
    "8-12": "Fuglen",
    "9-1": "RoaldDahl- karakter / Trøndersk kjennetegn",
    "9-5": "Dyr / ...på sporet",
    "9-9": "Politisk korrekt",
    "9-10": "Hunndyr / Eng",
    "10-0": "Spørre",
    "10-3": "Senere / Vaske- middel",
    "10-11": "En Harald",
    "11-2": "Instrument",
    "11-6": "Ujevn",
    "11-7": "Vemmelig",
    "12-2": "Gave til Jesus",
    "12-9": "Besitte",
    "13-0": "Tenner vi et lys for",
    "13-4": "Union",
    "13-8": "Typisk juletre"
     
    // "rad-kolonne": "kluetekst"
};


function lagBrett() {

    brett11.forEach((rad, i) => {
    if (rad.length !== 12) console.warn("Rad " + i + " har " + rad.length + " celler");
        });
    const container = document.getElementById("kryssord-brett11");
    container.innerHTML = "";

    brett11.forEach((rad, radIndex) => {
        rad.forEach((celle, kolonneIndex) => {
            const nøkkel = radIndex + "-" + kolonneIndex;

            if (celle === "rød") {
                const rødRute = document.createElement("div");
                rødRute.className = "rod-rute";
                container.appendChild(rødRute);

            } else if (celle === null && kluer11[nøkkel]) {
                // Blokkert rute MED klue-tekst
                const klueRute = document.createElement("div");
                klueRute.className = "klue-rute";
                klueRute.textContent = kluer11[nøkkel];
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
        if (rad < 0 || rad >= brett11.length || kolonne < 0 || kolonne >= brett11[0].length) return;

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