const CPTSHAPE_MODULE_ID = "ulunavir";
const CPTSHAPE_FIRE_ICON = "icons/svg/fire.svg";
const CPTSHAPE_COLD_ICON = "icons/svg/frozen.svg";
const CPTSHAPE_SHOCK_ICON = "icons/svg/lightning.svg";
const CPTSHAPE_WATER_ICON = "icons/svg/water.svg";

Hooks.once("init", () => {
  delete CONFIG.DND5E.spellSchools.abj;
  delete CONFIG.DND5E.spellSchools.con;
  delete CONFIG.DND5E.spellSchools.div;
  delete CONFIG.DND5E.spellSchools.enc;
  delete CONFIG.DND5E.spellSchools.evo;
  delete CONFIG.DND5E.spellSchools.ill;
  delete CONFIG.DND5E.spellSchools.nec;
  delete CONFIG.DND5E.spellSchools.psionics;
  delete CONFIG.DND5E.spellSchools.trs;

  CONFIG.DND5E.spellSchools.thermo = {
    label: "Thermokinesis",
    icon: "icons/svg/fire.svg",
    fullKey: "thermokinesis", // Full key used in enrichers
    reference: "JournalEntry.DZqkbIMDK5eMW3nn.JournalEntryPage.xSofVBe6QN38fx4M" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.aero = {
    label: "Aerotheurge",
    icon: "icons/svg/windmill.svg",
    fullKey: "aerotheurge", // Full key used in enrichers
    reference: "JournalEntry.DZqkbIMDK5eMW3nn.JournalEntryPage.TN2imzyu9TOqCxCs" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.hydro = {
    label: "Hydrosophist",
    icon: "icons/svg/water.svg",
    fullKey: "hydrosophist", // Full key used in enrichers
    reference: "JournalEntry.DZqkbIMDK5eMW3nn.JournalEntryPage.O08UlZzeiyMRTFxI" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.geo = {
    label: "Geomancer",
    icon: "icons/svg/mountain.svg",
    fullKey: "geomancer", // Full key used in enrichers
    reference: "JournalEntry.DZqkbIMDK5eMW3nn.JournalEntryPage.2QpyPON8iOQuOEuH" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.divine = {
    label: "Divine",
    icon: "icons/svg/angel.svg",
    fullKey: "divine", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.necro = {
    label: "Necromancy",
    icon: "icons/svg/skull.svg",
    fullKey: "necromancy", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.vita = {
    label: "Vitamancy",
    icon: "icons/svg/heart.svg",
    fullKey: "vitamancy", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.spectro = {
    label: "Spectromancy",
    icon: "icons/svg/eye.svg",
    fullKey: "spectromancy", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.psi = {
    label: "Psionic",
    icon: "icons/svg/daze.svg",
    fullKey: "psionic", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.poly = {
    label: "Polymorph",
    icon: "icons/svg/mystery-man.svg",
    fullKey: "polymorph", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.rot = {
    label: "Rot",
    icon: "icons/svg/poison.svg",
    fullKey: "rot", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
  CONFIG.DND5E.spellSchools.warfare = {
    label: "Warfare",
    icon: "icons/svg/sword.svg",
    fullKey: "warfare", // Full key used in enrichers
    reference: "" // UUID of journal entry page for rich tooltips
  };
});




Hooks.once("init", () => {
  const removeList = [
    "acid",
    "bludgeoning",
    "cold",
    "fire",
    "force",
    "lightning",
    "necrotic",
    "piercing",
    "poison",
    "psychic",
    "radiant",
    "slashing",
    "thunder"
  ];

  for (const key of removeList) {
    delete CONFIG.DND5E.damageTypes[key];
  }

  CONFIG.DND5E.damageTypes.magical = {
    label: "Magical",
    isPhysical: false,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.fire = {
    label: "Fire",
    isPhysical: true,
    icon: "",
    color: new Color(255, 0, 0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.cold = {
    label: "Cold",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.air = {
    label: "Air",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.electricity = {
    label: "Electricity",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.wet = {
    label: "Wet",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.radiant = {
    label: "Radiant",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.necrotic = {
    label: "Necrotic",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.psychic = {
    label: "Psychic",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.poison = {
    label: "Poison",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.radiation = {
    label: "Radiation",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.physical = {
    label: "Physical",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.piercing = {
    label: "Piercing",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.slashing = {
    label: "Slashing",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
  CONFIG.DND5E.damageTypes.bludgeoning = {
    label: "Bludgeoning",
    isPhysical: true,
    icon: "",
    color: new Color(0),
    reference: ""
  };
});

function getDamagePendingFlag(type) {
  return `damage.${type}.pending`;
}

function markDamagePending(type, damages, actor) {
  if (!Array.isArray(damages)) return false;
  const damageHit = damages.some((damage) => damage.type === type);
  if (!damageHit) return false;
  if (actor.getFlag(CPTSHAPE_MODULE_ID, getDamagePendingFlag(type))) return false;
  actor.setFlag(CPTSHAPE_MODULE_ID, getDamagePendingFlag(type), true);
  return true;
}

async function consumeDamagePending(type, actor) {
  const pending = actor.getFlag(CPTSHAPE_MODULE_ID, getDamagePendingFlag(type));
  if (!pending) return false;
  await actor.unsetFlag(CPTSHAPE_MODULE_ID, getDamagePendingFlag(type));
  return true;
}

async function incrementOrCreateEffect(actor, effectData) {
  const existing = actor.effects.find((effect) => effect.name === effectData.name);
  if (existing) {
    const currentRounds = existing.duration.rounds ?? 0;
    await existing.update({ "duration.rounds": currentRounds + (effectData.duration?.rounds ?? 1) });
    return existing;
  }

  const [created] = await actor.createEmbeddedDocuments("ActiveEffect", [effectData]);
  return created;
}

Hooks.on("dnd5e.preCalculateDamage", (actor, damages) => {
  markDamagePending("fire", damages, actor);
  markDamagePending("cold", damages, actor);
  markDamagePending("air", damages, actor);
  markDamagePending("electricity", damages, actor);
  markDamagePending("wet", damages, actor);
  markDamagePending("radiant", damages, actor);
  markDamagePending("necrotic", damages, actor);
  markDamagePending("psychic", damages, actor);
});

Hooks.on("dnd5e.preApplyDamage", async (actor, damageAmount, updates) => {
  if (await consumeDamagePending("fire", actor)) {
    await actor.createEmbeddedDocuments("ActiveEffect", [{
      name: "Burnt by Fire",
      img: CPTSHAPE_FIRE_ICON,
      duration: { rounds: 2 },
      changes: [{
        key: "system.bonusMaxHP",
        mode: CONST.ACTIVE_EFFECT_MODES.ADD,
        value: String(damageAmount * -0.25),
        priority: 20
      }]
    }]);
  }

  if (await consumeDamagePending("cold", actor)) {
    await incrementOrCreateEffect(actor, {
      name: "Cold",
      img: CPTSHAPE_COLD_ICON,
      duration: { rounds: 1 },
      changes: [
        {
          key: "system.ulunavir.map.max.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: "-1",
          priority: 20
        },
        {
          key: "system.ulunavir.map.recovery.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: "-1",
          priority: 20
        }
      ]
    });
  }

  if (await consumeDamagePending("air", actor)) {
    await actor.toggleStatusEffect("prone", { active: true });
  }

  if (await consumeDamagePending("electricity", actor)) {
    await incrementOrCreateEffect(actor, {
      name: "Shocked",
      img: CPTSHAPE_SHOCK_ICON,
      duration: { rounds: 1 },
      changes: [
        {
          key: "system.ulunavir.cap.recovery.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: -1,
          priority: 20
        },
        {
          key: "system.ulunavir.cap.max.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: -1,
          priority: 20
        }
      ]
    });
  }

  if (await consumeDamagePending("wet", actor)) {
    await incrementOrCreateEffect(actor, {
      name: "Wet",
      img: CPTSHAPE_WATER_ICON,
      duration: { rounds: 1 },
      changes: [
        {
          key: "system.ulunavir.cap.recovery.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: -1,
          priority: 20
        },
        {
          key: "system.ulunavir.cap.max.bonus",
          mode: CONST.ACTIVE_EFFECT_MODES.ADD,
          value: -1,
          priority: 20
        }
      ]
    });
  }

  if (await consumeDamagePending("radiant", actor)) {
    const isVulnerable = actor.effects.find((effect) => effect.name === "Undead" || effect.name === "Sinful");
    if (isVulnerable && updates?.["system.attributes.hp.value"] !== undefined) {
      const currentHP = actor.system.attributes.hp.value;
      const newHP = updates["system.attributes.hp.value"];
      const damageTaken = currentHP - newHP;
      const doubledDamage = damageTaken * 2;
      const finalHP = currentHP - doubledDamage;
      updates["system.attributes.hp.value"] = Math.max(finalHP, 0);
    }
  }

  if (await consumeDamagePending("necrotic", actor)) {
    console.debug(`${CPTSHAPE_MODULE_ID} | Necrotic effect placeholder triggered.`);
  }

  if (await consumeDamagePending("psychic", actor)) {
    console.debug(`${CPTSHAPE_MODULE_ID} | Psychic effect placeholder triggered.`);
  }
});

Hooks.once("init", () => {
  CONFIG.DND5E.conditionTypes.cptshape = {
    name: "Burning",
    img: CPTSHAPE_FIRE_ICON
  };
});

Hooks.on("combatTurnChange", async (combat) => {
  const combatant = combat.combatant;
  const actor = combatant?.actor;
  if (!actor) return;

  if (actor.statuses.has("cptshape")) {
    const roll = await new Roll("1d6").roll({ async: true });
    await roll.toMessage({ flavor: "Burning Damage" });
    await actor.applyDamage(roll.total);
  }
});

Hooks.once("init", () => {
  const removeList = [
    "charmed",
    "deafened",
    "exhaustion",
    "frightened",
    "grappled",
    "incapacitated",
    "invisible",
    "paralyzed",
    "petrified",
    "poisoned",
    "prone",
    "restrained",
    "stunned",
    "unconscious"
  ];

  for (const key of removeList) {
    delete CONFIG.DND5E.conditionTypes[key];
  }
});
