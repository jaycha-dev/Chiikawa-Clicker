const chiikawa = document.getElementById("chiikawa")
const scoreDisplay = document.getElementById("score")
const boostDisplay = document.getElementById("boost")
const upgradeButton = document.getElementById("upgrade")
const changeButton = document.getElementById("change")

let score = 0
let pointsPerClick = 1
let upgradeCost = 10

const characters = [
    { src: "Chiikawas/Chii+button.webp", name: "Chiikawa" },
    { src: "Chiikawas/usagi+button.webp", name: "Usagi" },
    { src: "Chiikawas/hachi+button.webp", name: "Hachiware" }
]
let characterIndex = 0

function updateScore() {
    scoreDisplay.textContent = `Shillings: ${score}`
}
function updatePointsPerClick(){
    boostDisplay.textContent = `Shills/Click: ${pointsPerClick}`
}

chiikawa.addEventListener("click", function () {
    score += pointsPerClick
    updateScore()
})

upgradeButton.addEventListener("click", function () {
    if (score < upgradeCost) {
        return
    }

    score -= upgradeCost
    pointsPerClick++
    upgradeCost = Math.ceil(upgradeCost * 1.5)
    upgradeButton.textContent = `Upgrade (${upgradeCost})`
    updateScore()
    updatePointsPerClick()
})

changeButton.addEventListener("click", function () {
    characterIndex = (characterIndex + 1) % characters.length
    const character = characters[characterIndex]
    chiikawa.src = character.src
    chiikawa.alt = character.name
})