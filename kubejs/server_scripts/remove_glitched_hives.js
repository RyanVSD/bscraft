// Issue #7: blossom and azalea advanced beehives are bugged
ServerEvents.recipes(event => {
  event.remove({ output: 'productivebees:advanced_quark_azalea_beehive' })
  event.remove({ output: 'productivebees:advanced_quark_blossom_beehive' })
})

ServerEvents.tags('item', event => {
  event.remove('productivebees:advanced_beehives', [
    'productivebees:advanced_quark_azalea_beehive',
    'productivebees:advanced_quark_blossom_beehive'
  ])
})
