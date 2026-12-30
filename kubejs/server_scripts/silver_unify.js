// Issue #5: keep Occultism silver, phase out Ice and Fire silver
ServerEvents.recipes(event => {
  event.replaceOutput({ mod: 'iceandfire' }, 'iceandfire:silver_ingot', 'occultism:silver_ingot')
  event.replaceOutput({ mod: 'iceandfire' }, 'iceandfire:silver_nugget', 'occultism:silver_nugget')
  event.replaceOutput({ mod: 'iceandfire' }, 'iceandfire:raw_silver', 'occultism:raw_silver')

  // Removed by ID, so tag-based recipes from other mods are left alone
  event.remove({ id: 'iceandfire:silver_ingot_from_smelting_raw_silver' })
  event.remove({ id: 'iceandfire:silver_ingot_from_blasting_raw_silver' })
  event.remove({ id: 'iceandfire:raw_silver_to_raw_silver_block' })

  // Converts raw silver players already have
  event.shapeless('occultism:raw_silver', ['iceandfire:raw_silver'])

  // Lets players convert ingots already owned or found in Ice and Fire loot
  event.shapeless('occultism:silver_ingot', ['iceandfire:silver_ingot'])
})
