const ULUNAVIR_MODULE_ID = "ulunavir";

function ensureNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

function ensureUlunavirAttr(root, path) {
  const parts = path.split(".");
  let current = root;

  for (let i = 0; i < parts.length - 1; i++) {
    current[parts[i]] ??= {};
    current = current[parts[i]];
  }

  const last = parts.at(-1);
  current[last] ??= {};
  current[last].bonus = ensureNumber(current[last].bonus, 0);
  current[last].value = ensureNumber(current[last].value, 0);

  return current[last];
}

function ensureUlunavirData(systemData) {
  const attrs = {
    crewCurrent: ensureUlunavirAttr(systemData, "ulunavir.ship.crew.current"),
    crewIdeal: ensureUlunavirAttr(systemData, "ulunavir.ship.crew.ideal"),
    crewMissing: ensureUlunavirAttr(systemData, "ulunavir.ship.crew.missing"),
    durabilityCurrent: ensureUlunavirAttr(systemData, "ulunavir.ship.durability.current"),
    durabilityMax: ensureUlunavirAttr(systemData, "ulunavir.ship.durability.max"),
    speed: ensureUlunavirAttr(systemData, "ulunavir.ship.speed"),
    cargoCurrent: ensureUlunavirAttr(systemData, "ulunavir.ship.cargo.current"),
    cargoMax: ensureUlunavirAttr(systemData, "ulunavir.ship.cargo.max"),
    cargoEncumbrance: ensureUlunavirAttr(systemData, "ulunavir.ship.cargo.encumbrance"),
    cargoMandatory: ensureUlunavirAttr(systemData, "ulunavir.ship.cargo.mandatory"),
    cannonCurrent: ensureUlunavirAttr(systemData, "ulunavir.ship.cannon.current"),
    cannonDamage: ensureUlunavirAttr(systemData, "ulunavir.ship.cannon.damage"),
    capMax: ensureUlunavirAttr(systemData, "ulunavir.cap.max"),
    capRecovery: ensureUlunavirAttr(systemData, "ulunavir.cap.recovery"),
    mapMax: ensureUlunavirAttr(systemData, "ulunavir.map.max"),
    mapRecovery: ensureUlunavirAttr(systemData, "ulunavir.map.recovery")
  };

  return attrs;
}

function computeUlunavirValues(systemData) {
  const attrs = ensureUlunavirData(systemData);

  attrs.crewIdeal.value = attrs.crewIdeal.bonus + 0;
  attrs.cannonCurrent.value = attrs.cannonCurrent.bonus + 0;
  attrs.cannonDamage.value = attrs.cannonDamage.bonus + 0;
  attrs.durabilityMax.value = attrs.durabilityMax.bonus + 0;
  attrs.speed.value = attrs.speed.bonus + 0;
  attrs.cargoMax.value = attrs.cargoMax.bonus + 0;

  attrs.crewCurrent.value = attrs.crewCurrent.bonus + 0;
  attrs.cargoCurrent.value = attrs.cargoCurrent.bonus + 0;
  attrs.durabilityCurrent.value = attrs.durabilityCurrent.bonus + 0;

  attrs.crewMissing.value = attrs.crewMissing.bonus + Math.max(0, (attrs.crewIdeal.value ?? 0) - (attrs.crewCurrent.value ?? 0));
  attrs.cargoEncumbrance.value = attrs.cargoEncumbrance.bonus + (Math.max(0, ((attrs.cargoCurrent.value ?? 0) - (attrs.cargoMax.value ?? 0))) / 1000);
  attrs.cargoCurrent.value = attrs.cargoCurrent.bonus + ((attrs.cannonCurrent.value ?? 0) * 2000);
  attrs.cargoMandatory.value = attrs.cargoMandatory.bonus + ((attrs.crewCurrent.value ?? 0) * 500);
  attrs.capRecovery.value = attrs.capRecovery.bonus + Math.floor(Math.max(0, ((attrs.crewCurrent.value ?? 0) - (attrs.crewIdeal.value ?? 0))) / 10);
  attrs.capMax.value = attrs.capMax.bonus + Math.floor(Math.max(0, ((attrs.crewCurrent.value ?? 0) - (attrs.crewIdeal.value ?? 0))) / 10);
  attrs.mapRecovery.value = attrs.mapRecovery.bonus + Math.max(0, attrs.speed.value - 7);
  attrs.mapMax.value = attrs.mapMax.bonus + Math.max(0, attrs.speed.value - 7);
}

Hooks.once("init", () => {
  const BaseActorClass = CONFIG.Actor.documentClass;

  class UlunavirActorDocument extends BaseActorClass {
    prepareBaseData() {
      super.prepareBaseData();
      if (game.system.id !== "dnd5e") return;
      ensureUlunavirData(this.system);
    }

    prepareDerivedData() {
      super.prepareDerivedData();
      if (game.system.id !== "dnd5e") return;
      computeUlunavirValues(this.system);
    }

    getRollData() {
      const rollData = super.getRollData();
      rollData.ulunavir = foundry.utils.deepClone(this.system.ulunavir ?? {});
      return rollData;
    }
  }

  CONFIG.Actor.documentClass = UlunavirActorDocument;
  console.log(`${ULUNAVIR_MODULE_ID} | Registered ulunavir actor data prep.`);
});
