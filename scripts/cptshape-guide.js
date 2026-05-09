/*
The SVG icons used for Damage Types, as well as Spell Schools and other places in the system require some small changes to make them adaptive to color changes when used in different places in the interface.

To modify an existing SVG to be responsive, open it in a text editor and remove any hardcoded fill="color" or stroke="color" attributes and replace them with the CSS equivalent: style="fill: var(--icon-fill, #000);". Any elements that should remain the same color regardless of the underlying system styling (such as the red strike through the "Blinded" status effect icon) shouldn't be modified.

Original:

<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height="512" width="512">
  <g fill="#000">
    <path d="…"/>
  </g>
</svg>

Adjusted:

<?xml version="1.0" encoding="utf-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" height="512" width="512">
  <g style="fill: var(--icon-fill, #000);">
    <path d="…"/>
  </g>
</svg>
*/





// worlds/the-cold-deck/icons/icon_aerotheurge.svg





// Henüz kullanım alanı olmayanlar
//
// difficultTerrainTypes // yeni bir terrain çeşidi eklenebilir
// equipmentTypes // yeni bir equipment türü eklenebilir, örneğin "Gadget" gibi
// hitDieTypes // hit die ekleniyor da ne işe yarar?
// limitedUsePeriods // recover la ilgili de gereksiz gibi
// traits // bilmiyorum...
// lootTypes // yeni loot türü ekler
// itemRarity // yeni nadirlik ekler
// itemProperties // ???
// CONFIG.DND5E.armorTypes.newArmorType = ""; // Light, Medium, Heavy, Natural, Shield. Bunlar gibi bir armor çeşidi daha ekler.
// armorProficiencies // bununla yeni armor çeşidi için proficiency eklenir.
// armorProficienciesMap // bununla proficiency armor çeşidine map'lenir.
// SPELL_SLOT_TABLE // spell slot tablosu güncellenir.
// currencies





// Yapılacaklar
//
// healingTypes // armor repair sistemi, undead heal sistemi eklencek







// rolltable'larda trinkets diye bir şey var ve journal da direk tablo olarak eklenebiliyor ve rollanabiliyor









// restTypes
Hooks.once("init", () => {
  CONFIG.DND5E.restTypes.shaperest = {
    label: "Shape Rest",
    icon: "icons/svg/sleep.svg",

    activationPeriods: ["shapeRest"],

    duration: {
      normal: 10,
      gritty: 60,
      epic: 1
    },

    recoverHitPoints: false,
    recoverHitDice: false,

    recoverSpellSlotTypes: new Set(["spell", "pact"]),

    recoverPeriods: ["shpr"],

    recoverTemp: false,
    recoverTempMax: false,

    exhaustionDelta: -1
  };

  CONFIG.DND5E.limitedUsePeriods.shpr = {
    label: "Shape Rest",
    abbreviation: "ShpR",
  };

  // https://github.com/foundryvtt/dnd5e/wiki/Hooks#dnd5eprerestcompleted
});








