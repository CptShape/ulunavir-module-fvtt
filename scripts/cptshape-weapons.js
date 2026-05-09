// consumableTypes
Hooks.once("init", () => {
  delete CONFIG.DND5E.consumableTypes.ammo.subtypes.slingBullet;
  delete CONFIG.DND5E.consumableTypes.ammo.subtypes.energyCell;
  delete CONFIG.DND5E.consumableTypes.ammo.subtypes.firearmBullet;

  CONFIG.DND5E.consumableTypes.ammo.subtypes.lightAmmo = "Light Ammo";
  CONFIG.DND5E.consumableTypes.ammo.subtypes.mediumAmmo = "Medium Ammo";
  CONFIG.DND5E.consumableTypes.ammo.subtypes.heavyAmmo = "Heavy Ammo";
  CONFIG.DND5E.consumableTypes.ammo.subtypes.shotgunAmmo = "Shotgun Ammo";
});
// ammoIds



/*
You will need a compendium (a shared compendium module works well for this) in which you store a base item,
just like the system already has the 'Items SRD' compendium with all the different weapons. Then, for each item
you want to add as a new 'base weapon', copy the uuid from the item's header using the book button (right-click
in Foundry V11 or lower, left-click in Foundry V12 or higher).
*/
// Adds new Weapon types of Hand Cannon and Magnum
Hooks.once("init", () => {
  CONFIG.DND5E.weaponIds.handCannon = "uuid";
  CONFIG.DND5E.weaponIds.magnum = "uuid";
  // etc etc
});

// Similar to the Weapon Types above, an item in a compendium will need to be referenced to create a new Tool Proficiency
// Adds new Tool Proficiency for Hacking Tools
Hooks.once("init", () => {
  CONFIG.DND5E.tools.hacking = {
    ability: "int",
    id: "uuid"
  };
});





// Adds a new "Laser" Weapon Property and Physical Property for resistance bypass
Hooks.once("init", () => {
  CONFIG.DND5E.itemProperties.laser = {
    label: "Laser",
    isPhysical: true
  };
  CONFIG.DND5E.validProperties.weapon.add("laser");
});

// Removes the Firearm Weapon Property
Hooks.once("init", () => {
  CONFIG.DND5E.validProperties.weapon.delete("fir");
});