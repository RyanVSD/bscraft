ItemEvents.modifyTooltips(event => {
    event.modify('oritech:enchantment_catalyst_block', tooltip => {
        tooltip.add(
            Text.gold('Pack Balance: ').append(
                Text.yellow('Enchantments are capped at +3 levels above vanilla max.')
            )
        );
        tooltip.add(
            Text.gray('Any levels applied past +3 will be automatically clamped.')
        );
    });
});

