let homeScore = 0
let guestScore = 0

function updateColors() {
    let homeScoreEl = document.getElementById("home-score-el")
    let guestScoreEl = document.getElementById("guest-score-el")
    
    if (homeScore > guestScore) {
        homeScoreEl.style.color = "var(--winning-clr)"
        guestScoreEl.style.color = "var(--losing-clr)"
    } else if (guestScore > homeScore) {
        homeScoreEl.style.color = "var(--losing-clr)"
        guestScoreEl.style.color = "var(--winning-clr)"
    } else {
        homeScoreEl.style.color = "var(--default-scr-clr)"
        guestScoreEl.style.color = "var(--default-scr-clr)"
    }
}


function addOne(team) {
    if (team === "home") {
        homeScore += 1
        document.getElementById("home-score-el").textContent = homeScore
    } else if (team === "guest") {
        guestScore += 1
        document.getElementById("guest-score-el").textContent = guestScore
    }
    updateColors()
}

function addTwo(team) {
    if (team === "home") {
        homeScore += 2
        document.getElementById("home-score-el").textContent = homeScore
    } else if (team === "guest") {
        guestScore += 2
        document.getElementById("guest-score-el").textContent = guestScore
    }
    updateColors()
}

function addThree(team) {
    if (team === "home") {
        homeScore += 3
        document.getElementById("home-score-el").textContent = homeScore
    } else if (team === "guest") {
        guestScore += 3
        document.getElementById("guest-score-el").textContent = guestScore
    }
    updateColors()
}

function resetGame() {
    homeScore = 0
    guestScore = 0

    document.getElementById("home-score-el").textContent = homeScore
    document.getElementById("guest-score-el").textContent = guestScore
    
    updateColors()
}