const wordleLøsningsord = "KAKAO";
const wordleAntallForsøk = 6;
const wordleOrdLengde = 5;

let wordleGjeldendeRad = 0;
let wordleGjeldendeBokstav = 0;
let wordleGjettetOrd = "";
let wordleSpillFerdig = false;

// Bygg brettet med tomme ruter
function wordleLagBrett() {
    const wordleBrett = document.getElementById("wordleBrett");
    wordleBrett.innerHTML = ""; // tøm brettet før det bygges på nytt

    for (let i = 0; i < wordleAntallForsøk; i++) {
        const rad = document.createElement("div");
        rad.className = "wordleRad";
        rad.id = "wordleRad" + i;

        for (let j = 0; j < wordleOrdLengde; j++) {
            const rute = document.createElement("div");
            rute.className = "wordleRute";
            rute.id = "wordleRute" + i + "-" + j;
            rad.appendChild(rute);
        }

        wordleBrett.appendChild(rad);
    }
}

// Lytt til tastetrykk
document.addEventListener("keydown", function(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    wordleHåndterTast(e.key.toUpperCase());
});

// Skriv en bokstav i neste ledige rute
function wordleSkriveBokstav(bokstav) {
    const rute = document.getElementById("wordleRute" + wordleGjeldendeRad + "-" + wordleGjeldendeBokstav);
    rute.textContent = bokstav;
    wordleGjettetOrd += bokstav;
    wordleGjeldendeBokstav++;
}

// Slett siste bokstav
function wordleSletteBokstav() {
    if (wordleGjeldendeBokstav === 0) return;

    wordleGjeldendeBokstav--;
    const rute = document.getElementById("wordleRute" + wordleGjeldendeRad + "-" + wordleGjeldendeBokstav);
    rute.textContent = "";
    wordleGjettetOrd = wordleGjettetOrd.slice(0, -1);
}

// Kjøres når spilleren trykker Enter
function wordleLevereGjett() {
    const wordleMelding = document.getElementById("wordleMelding");

    if (wordleGjettetOrd.length !== wordleOrdLengde) {
        wordleMelding.textContent = "Ordet må ha 5 bokstaver!";
        return;
    }

    wordleFargeleggRad();

    if (wordleGjettetOrd === wordleLøsningsord) {
        wordleMelding.textContent = "Riktig! Du gjettet ordet!";
        wordleSpillFerdig = true;
        return;
    }

    wordleGjeldendeRad++;
    wordleGjeldendeBokstav = 0;
    wordleGjettetOrd = "";
    wordleMelding.textContent = "";

    if (wordleGjeldendeRad === wordleAntallForsøk) {
        wordleMelding.textContent = "Du gikk tom for forsøk! Ordet var: " + wordleLøsningsord;
        wordleSpillFerdig = true;
    }
}

// Fargelegg raden basert på hvor riktig gjettet er
function wordleFargeleggRad() {
    const løsningBokstaver = wordleLøsningsord.split("");
    const gjettBokstaver = wordleGjettetOrd.split("");
    const brukt = new Array(wordleOrdLengde).fill(false);

    const status = new Array(wordleOrdLengde).fill("feil");

    for (let i = 0; i < wordleOrdLengde; i++) {
        if (gjettBokstaver[i] === løsningBokstaver[i]) {
            status[i] = "riktig";
            brukt[i] = true;
        }
    }

    for (let i = 0; i < wordleOrdLengde; i++) {
        if (status[i] === "riktig") continue;

        for (let j = 0; j < wordleOrdLengde; j++) {
            if (!brukt[j] && gjettBokstaver[i] === løsningBokstaver[j]) {
                status[i] = "feil-plass";
                brukt[j] = true;
                break;
            }
        }
    }

    for (let i = 0; i < wordleOrdLengde; i++) {
        const rute = document.getElementById("wordleRute" + wordleGjeldendeRad + "-" + i);
        rute.classList.add(status[i]);
        wordleOppdaterTastatur(gjettBokstaver[i], status[i]);
    }
}


// Tastaturoppsett (norsk)
const wordleTastaturRader = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "Å"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ø", "Æ"],
    ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "⌫"]
];

// Bygg tastaturet
function wordleLagTastatur() {
    const tastatur = document.getElementById("wordleTastatur");

    wordleTastaturRader.forEach(function(bokstaver) {
        const rad = document.createElement("div");
        rad.className = "wordleTastaturRad";

        bokstaver.forEach(function(tegn) {
            const tast = document.createElement("button");
            tast.className = "wordleTast";
            tast.textContent = tegn;

            if (tegn === "ENTER" || tegn === "⌫") {
                tast.classList.add("wordleTastBred");
            } else {
                tast.id = "wordleTast" + tegn;
            }

            tast.addEventListener("click", function() {
                wordleHåndterTast(tegn);
                tast.blur(); // hindrer at Enter-tasten "trykker" på knappen på nytt
            });

            rad.appendChild(tast);
        });

        tastatur.appendChild(rad);
    });
}

// Felles håndtering for fysisk og digitalt tastatur
function wordleHåndterTast(tast) {
    if (wordleSpillFerdig) return;

    if (tast === "ENTER") {
        wordleLevereGjett();
    } else if (tast === "BACKSPACE" || tast === "⌫") {
        wordleSletteBokstav();
    } else if (/^[A-ZÆØÅ]$/.test(tast) && wordleGjeldendeBokstav < wordleOrdLengde) {
        wordleSkriveBokstav(tast);
    }
}

// Fargelegg tastene (grønn > gul > grå, aldri nedgradering)
function wordleOppdaterTastatur(bokstav, status) {
    const tast = document.getElementById("wordleTast" + bokstav);
    if (!tast) return;

    if (tast.classList.contains("riktig")) return;
    if (tast.classList.contains("feil-plass") && status === "feil") return;

    tast.classList.remove("feil-plass", "feil");
    tast.classList.add(status);
}

// Start spillet

wordleLagBrett();
wordleLagTastatur();