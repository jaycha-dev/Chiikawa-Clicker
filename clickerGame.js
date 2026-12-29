const chiikawa = document.getElementById("chiikawa")
const scoreDisplay = document.getElementById("score")
const boostDisplay = document.getElementById("boost")
const upgradeButton = document.getElementById("click-upgrade")
const characterShop = document.getElementById("unlock-chiikawa")
const numWeeders = document.getElementById("numWeeders")
const numChefs = document.getElementById("numChefs")
const numHunters = document.getElementById("numHunters")
const SAVE_KEY = "chiikawa-clicker-save"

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

function isNonNegativeNumber(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0
}

function saveGame() {
    const saveData = {
        score,
        pointsPerClick,
        upgradeCost,
        unlockedCharacters,
        characterIndex,
        passiveUpgrades
    }

    localStorage.setItem(SAVE_KEY, JSON.stringify(saveData))
}

function loadGame() {
    const saved = localStorage.getItem(SAVE_KEY)
    if (!saved) {
        return
    }

    try {
        const saveData = JSON.parse(saved)

        if (isNonNegativeNumber(saveData.score)) {
            score = saveData.score
        }
        if (isNonNegativeNumber(saveData.pointsPerClick) && saveData.pointsPerClick >= 1) {
            pointsPerClick = saveData.pointsPerClick
        }
        if (isNonNegativeNumber(saveData.upgradeCost) && saveData.upgradeCost >= 10) {
            upgradeCost = saveData.upgradeCost
        }

        if (Array.isArray(saveData.unlockedCharacters)) {
            const validCharacters = saveData.unlockedCharacters.filter(
                index => Number.isInteger(index) && index >= 0 && index < characters.length
            )
            if (validCharacters.includes(0)) {
                unlockedCharacters.splice(0, unlockedCharacters.length, ...new Set(validCharacters))
            }
        }

        if (
            Number.isInteger(saveData.characterIndex)
            && unlockedCharacters.includes(saveData.characterIndex)
        ) {
            characterIndex = saveData.characterIndex
        }

        Object.entries(passiveUpgrades).forEach(([name, upgrade]) => {
            const savedUpgrade = saveData.passiveUpgrades?.[name]
            if (!savedUpgrade) {
                return
            }

            if (isNonNegativeNumber(savedUpgrade.cost)) {
                upgrade.cost = savedUpgrade.cost
            }
            if (isNonNegativeNumber(savedUpgrade.owned)) {
                upgrade.owned = savedUpgrade.owned
            }
        })
    } catch (error) {
        console.warn("Could not load the saved game.", error)
    }
}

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
        saveGame()
    }
}, 500)

// loading data and seting up website
loadGame()
updateScore()
updatePointsPerClick()
upgradeButton.textContent = `Upgrade (${upgradeCost})`
equipCharacter(characterIndex)
updatePassiveUpgradeCounts()
updatePassiveIncome()
document.querySelectorAll(".buy-upgrade").forEach(button => {
    const upgrade = passiveUpgrades[button.dataset.upgrade]
    button.textContent = `Buy (${upgrade.cost})`
})

window.addEventListener("beforeunload", saveGame)
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
        saveGame()
    }
})