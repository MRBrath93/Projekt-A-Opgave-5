let secretCode = [];

// Funktion til at generere hemmelig 4-cifret kode
function makeSecretCode() {
    secretCode = [];
    for (let i = 0; i < 4; i++) {
        secretCode.push(Math.floor(Math.random() * 10)); // tilfældige tal 0-9
    }
    console.log("Hemmeligt kodeord (snyd): " + secretCode.join(""));
}

// Funktion til at evaluere brugerens gæt
function evaluateGuess(guess) {
    // Tællere der holder styr på antal cifre der er placeret korrekt og hvilke cifre der er korrekte men står forkert.
    let correctGuess = 0;
    let correctNumber = 0;


    // --- KOPI AF DEN HEMMELIGE KODE OG BRUGERENS GÆT. ---
    // (Kopi af secretCode og guess – ikke en reference til det samme array. (spread-operator))
    let codeCopy = [...secretCode];
    let guessCopy = [...guess];

    // --- TRIN 1: Find cifre på den rigtige plads ---
    for (let i = 0; i < 4; i++) {
        if (guessCopy[i] === codeCopy[i]) {
            correctGuess++;
            guessCopy[i] = codeCopy[i] = null;
        }
    }

    // --- TRIN 2: Find cifre på den forkerte plads ---
    for (let i = 0; i < 4; i++) {
        if (guessCopy[i] !== null) {
            for (let j = 0; j < 4; j++) {
                if (codeCopy[j] === guessCopy[i]) {
                    correctNumber++;
                    codeCopy[j] = null;
                    break;
                }
            }
        }
    }

    // Returnér resultatet som et objekt
    return { correctGuess, correctNumber };
}

// Funktion til at hente brugerens gæt og teste det
function testGuess() {
    const guess = [
        Number(document.querySelector("#number1").value),
        Number(document.querySelector("#number2").value),
        Number(document.querySelector("#number3").value),
        Number(document.querySelector("#number4").value)
    ];

    // --- Tjek at alle felter har gyldige værdier ---
    for (let i = 0; i < 4; i++) {
        let value = guess[i];

        // Tjek om input er et enkelt ciffer mellem 0 og 9, samt om det er et tal eller om feltet er tomt. Return stopper hele funktionen. 
        if (value === "" || isNaN(value) || value < 0 || value > 9) {
            document.querySelector("#error").innerText = "Alle felter skal indeholde præcis ét ciffer (0-9)!";
            document.querySelector("#output").innerText = "";
            return;
        }
    }

    document.querySelector("#error").innerText = "";

    // Evaluer gættet
    let result = evaluateGuess(guess);

    if (result.correctGuess === 4) {
        const outputEl = document.querySelector("#output");
        const lockEl = document.querySelector(".lock");
        const welcomeEl = document.querySelector(".welcome");
        const mainEl = document.querySelector("main");

        welcomeEl.innerHTML = `Velkommen ind! Du gættede koden ${secretCode.join("")}.`;

        mainEl.style.backgroundColor = "rgba(255, 255, 255, 0)";
        mainEl.style.backdropFilter = "blur(0px)";
        mainEl.style.border = "none";
        welcomeEl.style.animation = "slide-in-effect 1s cubic-bezier(0.250, 0.460, 0.450, 0.940) both";

        lockEl.classList.add("hidden");
        welcomeEl.classList.remove("hidden");

        outputEl.innerHTML = "";

    } else {
        const outputEl = document.querySelector("#output");

        if (result.correctGuess > 0 && result.correctNumber === 0) {
            // Kun korrekt placerede tal
            outputEl.innerHTML = `<p>${result.correctGuess} ${result.correctGuess === 1 ? "ciffer" : "cifre"} er rigtig placeret.</p>`;

        } else if (result.correctGuess === 0 && result.correctNumber > 0) {
            // Rigtige tal men ikke korrekt placering
            outputEl.innerHTML = `<p>${result.correctNumber} ${result.correctNumber === 1 ? "ciffer" : "cifre"} indgår i koden, men står ikke på ${result.correctNumber === 1 ? "den" : "de"}  rigtige ${result.correctNumber === 1 ? "plads" : "pladser"}.</p>`;

        } else if (result.correctGuess > 0 && result.correctNumber > 0) {
            // Kombination
            outputEl.innerHTML =
                `<p>${result.correctGuess} ${result.correctGuess === 1 ? "ciffer" : "cifre"} rigtig placeret.</p>
         <p>${result.correctNumber} ${result.correctNumber === 1 ? "ciffer" : "cifre"} indgår i koden, men står ikke på den rigtige plads.</p>`;

        } else {
            // Ingen rigtige cifre
            outputEl.innerHTML = "Ingen af tallene indgår i koden.";
        }
    }
}


makeSecretCode();