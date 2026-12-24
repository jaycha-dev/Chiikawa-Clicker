const chiikawa = document.getElementById("chiikawa")
const scoreDisplay = document.getElementById("score")
const boostDisplay = document.getElementById("boost")
const upgradeButton = document.getElementById("click-upgrade")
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

const passiveIncomeDisplay = document.getElementById("passive-income")

const passiveUpgrades = {
    weeding: {cost: 50, income: 1, owned: 0},
    ramen: {cost: 150, income: 5, owned: 0},
    hunting: {cost: 50, income: 50, owned: 0}
}

function getPassiveIncome(){
    return Object.values(passiveUpgrades).reduce((total,upgrade) => total + upgrade.owned * upgrade.income,0)
}
function updatePassiveIncome() {
    passiveIncomeDisplay.textContent =
        `Passive income: ${getPassiveIncome()}/sec`
}

document.querySelectorAll(".buy-upgrade").forEach(button => {
    const upgradeName = button.dataset.upgrade
    const upgrade = passiveUpgrades[upgradeName]
    button.textContent = `Buy (${upgrade.cost})`

    button.addEventListener("click", function () {
        if (score < upgrade.cost) {
            return
        }

        score -= upgrade.cost
        upgrade.owned++
        upgrade.cost = Math.ceil(upgrade.cost * 1.5)
        button.textContent = `Buy (${upgrade.cost})`

        updateScore()
        updatePassiveIncome()
    })
})

setInterval(function () {
    const income = getPassiveIncome()

    if (income > 0) {
        score += income
        updateScore()
    }
}, 1000)