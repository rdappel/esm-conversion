
// todo: Convert to ES6 module syntax (Named exports)

const trainHero = hero => {
    const { level, strength, agility, wisdom } = hero

    return {
        ...hero,
        level: level + 1,
        strength: strength + 2,
        agility: agility + 1,
        wisdom: wisdom + 1
    }
}

const calculatePowerLevel = ({ level, strength, agility, wisdom }) => {
    return level * 5 + strength * 2 + agility * 1.5 + wisdom
}

module.exports = {
    trainHero,
    calculatePowerLevel
}
