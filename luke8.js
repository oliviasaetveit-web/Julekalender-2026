// Kategoriene og ordene deres.
// Rekkefølgen på kategoriene bestemmer hvilken farge de får (se CSS: riktig-kategori-0, -1, -2, -3)
const kategorier = [
    {
        navn: "Gave til mor i 'Julepresangen'",
        ord: ["SYBORD", "KISTE", "SKRIN", "FUGLEBRETT"]
    },
    {
        navn: "Starter med synonym til 'tidligere'", // finn bedre formulering
        ord: ["PRESANG", "EKSAMEN", "FØRER", "FORUTSE"]
    },
    {
        navn: "Fornavn",
        ord: ["ANE", "TINE", "DAG", "FINN"]
    },
    {
        navn: "Rimer på kortfarge",
        ord: ["PUTER", "LØVER", "PAR", "ERTER"]
    }
];

let valgteKnapper = []; // holder styr på hvilke knapper som er markert nå
let løsteKategorier = []; // indekser til kategorier som allerede er løst
let gjenståendeForsøk = 4;

// Tegn prikkene som viser gjenstående forsøk
function visForsøk() {
    const prikkerContainer = document.getElementById("prikker");
    prikkerContainer.innerHTML = "";

    for (let i = 0; i < 4; i++) {
        const prikk = document.createElement("span");
        prikk.className = "prikk";
        if (i >= gjenståendeForsøk) {
            prikk.classList.add("brukt");
        }
        prikkerContainer.appendChild(prikk);
    }
}


// Lag en flat liste med {ord, kategoriIndex} for alle 16 ordene
function lagOrdliste() {
    let liste = [];
    kategorier.forEach((kategori, kategoriIndex) => {
        kategori.ord.forEach(ord => {
            liste.push({ ord: ord, kategoriIndex: kategoriIndex });
        });
    });
    return liste;
}

// Bland en liste (Fisher-Yates shuffle)
function bland(liste) {
    for (let i = liste.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [liste[i], liste[j]] = [liste[j], liste[i]];
    }
    return liste;
}

// Bygg spillbrettet med knapper i tilfeldig rekkefølge
function startSpill() {
    const spillbrett = document.getElementById("spillbrett");
    spillbrett.innerHTML = ""; // tøm brettet først

    const ordliste = bland(lagOrdliste());

    ordliste.forEach((element, index) => {
        const knapp = document.createElement("button");
        knapp.className = "round-btn";
        knapp.id = "knapp" + index;
        knapp.textContent = element.ord;
        knapp.dataset.kategori = element.kategoriIndex; // lagre kategori-info på knappen
        knapp.onclick = () => velgKnapp(knapp);
        spillbrett.appendChild(knapp);
    });
    visForsøk(); // NY
}

// Kjøres når en knapp trykkes
function velgKnapp(knapp) {
    // Hvis knappen allerede er løst (tilhører en løst kategori), gjør ingenting
    if (knapp.classList.contains("løst")) {
        return;
    }

    // Hvis knappen allerede er valgt -> avmarker den
    if (valgteKnapper.includes(knapp)) {
        knapp.classList.remove("valgt");
        valgteKnapper = valgteKnapper.filter(k => k !== knapp);
        return;
    }

    // Ikke la spilleren velge mer enn 4 knapper
    if (valgteKnapper.length >= 4) {
        return;
    }

    knapp.classList.add("valgt");
    valgteKnapper.push(knapp);
}

// Kjøres når man trykker BEKREFT
function sjekkSvar() {
    const melding = document.getElementById("melding");

    if (valgteKnapper.length !== 4) {
        melding.textContent = "Du må velge nøyaktig 4 ord!";
        return;
    }

    const kategoriIndekser = valgteKnapper.map(knapp => knapp.dataset.kategori);
    const alleLike = kategoriIndekser.every(k => k === kategoriIndekser[0]);

    const antallPerKategori = {};
    kategoriIndekser.forEach(k => {
        antallPerKategori[k] = (antallPerKategori[k] || 0) + 1;
    });
    const høyesteAntall = Math.max(...Object.values(antallPerKategori));

    if (alleLike) {
        const kategoriIndex = kategoriIndekser[0];
        melding.textContent = "Riktig! Kategorien var: " + kategorier[kategoriIndex].navn;

        visLostKategori(kategoriIndex);

        løsteKategorier.push(kategoriIndex);
        valgteKnapper = [];

        if (løsteKategorier.length === 4) {
            melding.textContent = "Gratulerer, du har løst alle kategoriene!";
        }

    } else {
        // Feil gjett (enten "nære" eller helt feil) -> trekk fra ett forsøk
        gjenståendeForsøk--;
        visForsøk();

        if (høyesteAntall === 3) {
            melding.textContent = "Du er nære! Tre av ordene hører sammen.";
        } else {
            melding.textContent = "Disse ordene hører ikke sammen. Prøv igjen!";
        }

        valgteKnapper.forEach(knapp => knapp.classList.remove("valgt"));
        valgteKnapper = [];

        if (gjenståendeForsøk === 0) {
            avsluttSpill();
        }
    }
}

// Kjøres når spilleren går tom for forsøk
function avsluttSpill() {
    const melding = document.getElementById("melding");
    melding.textContent = "Du er tom for forsøk! En ny luke kan åpnes i morgen;)";

    // Gjør alle gjenværende knapper uklikkbare
    const knapper = document.querySelectorAll(".round-btn");
    knapper.forEach(knapp => {
        knapp.onclick = null;
        knapp.style.opacity = "0.5";
    });

    // Gjør BEKREFT-knappen inaktiv
    document.getElementById("bekreftKnapp").disabled = true;
}

// Flytter de fire riktige knappene til en farget rad øverst, og røper kategorinavnet
function visLostKategori(kategoriIndex) {
    const losteRader = document.getElementById("losteRader");

    // Lag den nye raden
    const rad = document.createElement("div");
    rad.className = "lost-rad riktig-kategori-" + kategoriIndex;

    // Kategorinavn
    const navnElement = document.createElement("div");
    navnElement.className = "kategori-navn";
    navnElement.textContent = kategorier[kategoriIndex].navn;

    // Ordene i kategorien
    const ordElement = document.createElement("div");
    ordElement.className = "kategori-ord";
    ordElement.textContent = kategorier[kategoriIndex].ord.join(", ");

    rad.appendChild(navnElement);
    rad.appendChild(ordElement);
    losteRader.appendChild(rad);

    // Fjern de fire knappene fra spillbrettet
    valgteKnapper.forEach(knapp => knapp.remove());
}

// Start spillet når siden lastes
startSpill();

//MÅ sørge for at man ikke fortsatt kan trykke "BEKREFT" etter man har funnet alle kategoriene