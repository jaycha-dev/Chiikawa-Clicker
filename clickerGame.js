const chiikawa = document.getElementById("chiikawa")
const scoreDisplay = document.getElementById("score")
const boostDisplay = document.getElementById("boost")
const upgradeButton = document.getElementById("click-upgrade")
const characterShop = document.getElementById("unlock-chiikawa")
const numWeeders = document.getElementById("numWeeders")
const numChefs = document.getElementById("numChefs")
const numHunters = document.getElementById("numHunters")

let score = 0
let pointsPerClick = 1 
let upgradeCost = 10

// information for all characters
const characters = [
    { 
        src: "Chiikawas/Chii+button.png", 
        name: "Chiikawa", 
        cost: 0, 
        theme: {
            primary: "#f7adbb",
            background: "#fffbfd",
            accent: "#ffffff"
        }
    },
    { 
        src: "Chiikawas/hachi+button.png", 
        name: "Hachiware", 
        cost: 100,
        theme: {
            primary: "#64cced",
            background: "#e7f8ff",
            accent: "#ffffff"
        }
    },
    { 
        src: "Chiikawas/usagi+button.png", 
        name: "Usagi", 
        cost: 250,
        theme: {
            primary: "#f4d166",
            background: "#fffae9",
            accent: "#ffffff"
        }
    }
]
const unlockedCharacters = [0]
let characterIndex = 0

function equipCharacter(index) {
    // Changes the equiped character
    characterIndex = index
    const character = characters[index]
    chiikawa.src = character.src
    chiikawa.alt = character.name

    // Sets up the color theme
    const root = document.documentElement
    root.style.setProperty("--theme-primary", character.theme.primary)
    root.style.setProperty("--theme-background", character.theme.background)
    root.style.setProperty("--theme-accent", character.theme.accent)
    renderCharacterShop()
}

// creates buttons for purchasing new chiikawas
function renderCharacterShop() {
    characterShop.replaceChildren()

    characters.forEach((character, index) => {
        const item = document.createElement("div")
        item.className = "character-store-item"

        const name = document.createElement("p")
        name.textContent = character.name

        const button = document.createElement("button")
        const isUnlocked = unlockedCharacters.includes(index)

        if (!isUnlocked) {
            button.textContent = `Buy (${character.cost})`
            button.addEventListener("click", function () {
                if (score < character.cost) {
                    return
                }

                score -= character.cost
                unlockedCharacters.push(index)
                updateScore()
                equipCharacter(index)
            })
        } else if (characterIndex === index) {
            button.textContent = "Equipped"
            button.disabled = true
        } else {
            button.textContent = "Equip"
            button.addEventListener("click", function () {
                equipCharacter(index)
            })
        }

        item.append(name, button)
        characterShop.append(item)
    })
}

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



equipCharacter(0)

const passiveIncomeDisplay = document.getElementById("passive-income")

const passiveUpgrades = {
    weeding: {cost: 50, income: .5, owned: 0},
    ramen: {cost: 150, income: 2.5, owned: 0},
    hunting: {cost: 500, income: 12.5, owned: 0}
} 
function updatePassiveUpgradeCounts() {
    numWeeders.textContent = `Weeders: ${passiveUpgrades.weeding.owned}`
    numChefs.textContent = `Ramen chefs: ${passiveUpgrades.ramen.owned}`
    numHunters.textContent = `Hunters: ${passiveUpgrades.hunting.owned}`
}

function getPassiveIncome(){
    return Object.values(passiveUpgrades).reduce((total,upgrade) => total + upgrade.owned * upgrade.income,0)
}
function updatePassiveIncome() {
    passiveIncomeDisplay.textContent =
        `Job income: ${getPassiveIncome()*2}/sec`
    
}

updatePassiveUpgradeCounts()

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
        updatePassiveUpgradeCounts()
    })
})

setInterval(function () {
    const income = getPassiveIncome()

    if (income > 0) {
        score += income
        updateScore()
    }
}, 500)