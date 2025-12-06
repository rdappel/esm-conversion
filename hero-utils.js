// hero-utils.js

const trainHero = hero => {
    // Training boosts stats slightly, capped to keep it simple
    return {
        ...hero,
        level: hero.level + 1,
        strength: hero.strength + 2,
        agility: hero.agility + 1,
        wisdom: hero.wisdom + 1
    }
}

const calculatePowerLevel = hero => {
    // Silly but fun RPG math
    return (
        hero.level * 5 +
        hero.strength * 2 +
        hero.agility * 1.5 +
        hero.wisdom
    )
}

module.exports = {
    trainHero,
    calculatePowerLevel
}
