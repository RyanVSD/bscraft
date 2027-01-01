const OVER_LEVEL_CAP = 5;
const $DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');
const $ItemEnchantments = Java.loadClass('net.minecraft.world.item.enchantment.ItemEnchantments');

function clampComponent(item, componentType) {
    let enchants = item.get(componentType);
    if (!enchants || enchants.isEmpty()) return false;

    let mutable = new $ItemEnchantments.Mutable(enchants);
    let modified = false;

    enchants.entrySet().forEach(entry => {
        let holder = entry.getKey();
        let currentLevel = entry.getIntValue();
        let maxAllowed = holder.value().getMaxLevel() + OVER_LEVEL_CAP;

        if (currentLevel > maxAllowed) {
            mutable.set(holder, maxAllowed);
            modified = true;
        }
    });

    if (modified) {
        item.set(componentType, mutable.toImmutable());
    }
    return modified;
}

PlayerEvents.inventoryChanged(event => {
    let item = event.item;
    if (item.isEmpty()) return;

    let clampedItem = clampComponent(item, $DataComponents.ENCHANTMENTS);
    let clampedBook = clampComponent(item, $DataComponents.STORED_ENCHANTMENTS);

    if (clampedItem || clampedBook) {
        event.player.tell(
            Text.gold('[Server] ').append(
                Text.yellow(`Enchantments are capped at +${OVER_LEVEL_CAP} above vanilla maximum!`)
            )
        );
    }
});

