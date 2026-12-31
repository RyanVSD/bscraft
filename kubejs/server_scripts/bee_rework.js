// Bee rework: removed bees keep existing in the world, they just can't be obtained
ServerEvents.recipes(event => {
  const removed = [
    'bee_breeding/alloys/mithril_bee',
    'bee_breeding/alloys/steel_bee',
    'bee_conversion/oritech/strange_matter_bee',
    'bee_conversion/oritech/sheol_fire_bee',
    'bee_conversion/oritech/sulfuric_acid_bee',
    'bee_conversion/butcher_bee',
    'oritech/foundry/alloy/biosteel_bee',
    'oritech/foundry/alloy/adamant_bee',
    'oritech/foundry/alloy/energite_bee',
    'oritech/foundry/alloy/duratium_bee',
    'oritech/grinder/fluxite_bee',
    'oritech/atomicforge/prometheum_bee',
    'bee_breeding/alloys/bronze_bee',
    'bee_breeding/alloys/brass_bee',
    'bee_breeding/alloys/electrum_bee',
    'bee_breeding/materials/plastic_bee',
    'bee_breeding/dusts/sulfur_bee',
    'neovitae/hellfire_forge/hellfire_bee',
    'neovitae/hematophagous_bee'
  ]
  // Old recipes for the reworked bees
  const replaced = [
    'bee_conversion/sculk_bee',
    'ars_nouveau/arcane_bee',
    'irons_spellbooks/shaped/diamond_bee_to_arcane_essence_bee',
    'bee_breeding/experience_bee',
    'bee_breeding/appliedenergistics2/spacial_bee',
    'bee_breeding/raw_materials/silver_bee',
    'occultism/iesnium_bee'
  ]
  removed.concat(replaced).forEach(path => event.remove({ id: 'productivebees:' + path }))

  const egg = 'productivebees:spawn_egg_configurable_bee'
  const data = type => ({ 'minecraft:entity_data': { id: 'productivebees:configurable_bee', type: 'productivebees:' + type } })
  const bee = type => ({ type: 'productivebees:component', components: data(type), items: egg })
  const result = type => ({ id: egg, count: 1, components: data(type) })
  const times = (n, item) => { var list = []; for (var i = 0; i < n; i++) list.push({ item: item }); return list }
  const add = (name, recipe) => event.custom(recipe).id('bscraft:bees/' + name)

  add('sculk', {
    type: 'productivebees:bee_conversion',
    source: 'productivebees:digger_bee',
    result: 'productivebees:sculk',
    item: { item: 'minecraft:echo_shard' },
    chance: 0.3
  })

  add('arcane', {
    type: 'ars_nouveau:enchanting_apparatus',
    keepNbtOfReagent: false,
    pedestalItems: times(8, 'ars_nouveau:source_gem_block'),
    reagent: bee('amethyst'),
    result: result('arcane'),
    sourceCost: 0
  })

  add('arcane_essence', {
    type: 'minecraft:crafting_shaped',
    pattern: ['xxx', 'xyx', 'xxx'],
    key: { x: { item: 'irons_spellbooks:epic_ink' }, y: bee('diamond') },
    result: result('arcane_essence')
  })

  add('experience', {
    type: 'create:mixing',
    heat_requirement: 'heated',
    ingredients: [bee('emerald')].concat(times(8, 'create:experience_block')),
    results: [result('experience')]
  })

  add('spacial', {
    type: 'oritech:atomic_forge',
    fluidInput: { amount: 0, fluid: 'minecraft:empty' },
    fluidOutputs: [],
    ingredients: [bee('ender'), { item: 'ae2:flawless_budding_quartz' }, { item: 'ae2:singularity' }],
    results: [result('spacial')],
    time: 240
  })

  // Rituals: bee on the golden bowl in the middle, blocks in the bowls around it
  const ritual = (type, pentacle, activation, block) => add(type, {
    type: 'occultism:ritual',
    ritual_type: 'occultism:craft',
    pentacle_id: 'occultism:' + pentacle,
    activation_item: activation,
    ingredients: times(4, block),
    duration: 300,
    ritual_dummy: { id: 'occultism:ritual_dummy/custom_ritual_craft', count: 1 },
    result: result(type)
  })

  // Strigeor's Higher Binding
  ritual('silver', 'craft_djinni', { item: 'productivebees:spawn_egg_mason_bee' }, 'occultism:silver_block')
  // Uphyxes Inverted Tower
  ritual('iesnium', 'craft_marid', bee('silver'), 'occultism:iesnium_block')
})
