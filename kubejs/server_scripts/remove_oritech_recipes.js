ServerEvents.recipes(event => {
  const removed = [
    'crafting/exoboostedelytra',   // 1: cheap Boosted Exo Elytra
    'crafting/basicjetpackalt',    // 2: blaze powder Jetpack
    'crafting/centrifuge',         // 3: expensive Centrifuge
    'crafting/electricfurnace',    // 4: silicon Powered Furnace
    'crafting/charger',            // 5: redstone block Charger
    'crafting/refinerymodule'      // 12: slimeball Refinery Module
  ]
  removed.forEach(id => event.remove({ id: 'oritech:' + id }))
})
