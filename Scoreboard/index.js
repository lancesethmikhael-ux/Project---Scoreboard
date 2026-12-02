let homeEl = document.getElementById("home-el")
let guestEl = document.getElementById("guest-el")

let countHome = 0
let countGuest = 0

function plusOneHome() {
    countHome = countHome + 1
    homeEl.textContent = countHome
}

function plusTwoHome() {
    countHome = countHome + 2
    homeEl.textContent = countHome
}

function plusThreeHome() {
    countHome = countHome + 3
    homeEl.textContent = countHome
}

function plusOneGuest() {
    countGuest = countGuest + 1
    guestEl.textContent = countGuest
}

function plusTwoGuest() {
    countGuest = countGuest + 2
    guestEl.textContent = countGuest
}

function plusThreeGuest() {
    countGuest = countGuest + 3
    guestEl.textContent = countGuest
}