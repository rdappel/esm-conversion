
// todo: Convert to ES6 module syntax
const world = require('./world')
const { trainHero, calculatePowerLevel } = require('./hero-utils')


console.log('=== Realm Status ===')
console.log(`World: ${world.name}`)
console.log(`Danger Level: ${world.dangerLevel}`)
console.log('')

let hero = {
    name: 'Aerin Shadowstep',
    level: 3,
    strength: 14,
    agility: 18,
    wisdom: 9
}

console.log('Before Training:', hero)

hero = trainHero(hero)

console.log('\nAfter Training:', hero)
console.log(`Power Level: ${calculatePowerLevel(hero)}`)
