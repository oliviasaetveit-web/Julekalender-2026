const brett9 = [
    ["K", "L", "E", "M", "E", "N", "T", "I", "N"]
];

const land = [
    "Katalonia", "Latvia", "England", "Mexico", "Etiopia",
    "New Zealand", "Tyskland", "Irland", "Nederland",
    "Sverige", "Finland", "Uganda", "Russland", "Australia", "Polen"
];


function lagBrett9() {
    const container = document.getElementById("juletradisjoner-brett");
    container.innerHTML = "";

    brett9.forEach((rad, radIndex) => {
        
        rad.forEach((celle, kolonneIndex) => {            
            const rute = document.createElement("input");
            rute.type = "text";
            rute.maxLength = 1;
            rute.className = "rute";
            rute.dataset.rad = radIndex;
            rute.dataset.kolonne = kolonneIndex;
            rute.dataset.fasit = celle;
            container.appendChild(rute);
        });
    });
}

function sjekkJuletradisjoner() {
    const ruter = document.querySelectorAll(".rute");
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

document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    if (e.target.id === "sjekkKnapp") return;

    sjekkJuletradisjoner();
});

const ordbank = document.getElementById("ordbank");
[...land].sort(() => Math.random() - 0.5).forEach(tekst => {
    const boks = document.createElement("div");
    boks.className = "ordboks";
    boks.textContent = tekst;
    ordbank.appendChild(boks);
});

let dratt = null;   // boksen som dras
let kopi = null;    // visuell kopi som følger pekeren
let offsetX = 0;
let offsetY = 0;

function finnMal(x, y) {
    const el = document.elementFromPoint(x, y);
    return el ? el.closest(".slipp-sone, #ordbank") : null;
}

function fjernMarkering() {
    document.querySelectorAll(".slipp-sone.over")
        .forEach(s => s.classList.remove("over"));
}

document.addEventListener("pointerdown", function (e) {
    const boks = e.target.closest(".ordboks");
    if (!boks) return;

    dratt = boks;
    const r = boks.getBoundingClientRect();
    offsetX = e.clientX - r.left;
    offsetY = e.clientY - r.top;

    kopi = boks.cloneNode(true);
    kopi.classList.add("ghost");
    kopi.style.width = r.width + "px";
    kopi.style.left = r.left + "px";
    kopi.style.top = r.top + "px";
    document.body.appendChild(kopi);

    boks.classList.add("drar");
    boks.setPointerCapture(e.pointerId);
});

document.addEventListener("pointermove", function (e) {
    if (!dratt) return;

    kopi.style.left = (e.clientX - offsetX) + "px";
    kopi.style.top = (e.clientY - offsetY) + "px";

    fjernMarkering();
    const mal = finnMal(e.clientX, e.clientY);
    if (mal && mal.classList.contains("slipp-sone")) {
        mal.classList.add("over");
    }
});

function slipp(e) {
    if (!dratt) return;

    const mal = e.type === "pointerup" ? finnMal(e.clientX, e.clientY) : null;

    if (mal) {
        if (mal.classList.contains("slipp-sone")) {
            const eksisterende = mal.querySelector(".ordboks");
            if (eksisterende && eksisterende !== dratt) {
                ordbank.appendChild(eksisterende);
            }
        }
        mal.appendChild(dratt);
    }

    dratt.classList.remove("drar");
    kopi.remove();
    fjernMarkering();
    dratt = null;
    kopi = null;
}

document.addEventListener("pointerup", slipp);
document.addEventListener("pointercancel", slipp);


lagBrett9();