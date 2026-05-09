const CPTSHAPE_MODULE_ID = "ulunavir";

Hooks.once("init", () => {
  CONFIG.DND5E.maxLevel = 100;
  CONFIG.DND5E.maxAbilityScore = 100;

  CONFIG.DND5E.spellLevels = {
    ...CONFIG.DND5E.spellLevels,
    10: "10th Level",
    11: "11th Level",
    12: "12th Level",
    13: "13th Level",
    14: "14th Level",
    15: "15th Level",
    16: "16th Level"
  };

  // Modify encumbrance thresholds
  CONFIG.DND5E.encumbrance.threshold.encumbered = {
    imperial: 8,
    metric: 4
  };
  CONFIG.DND5E.encumbrance.threshold.heavilyEncumbered = {
    imperial: 14,
    metric: 9
  };
  CONFIG.DND5E.encumbrance.threshold.maximum = {
    imperial: 20,
    metric: 10
  };



  // Add a new AC Calculation
  CONFIG.DND5E.armorClasses.fortitude = {
    label: "Fortitude",
    formula: "13 + @abilities.con.mod"
  };



  // XP
  function xpFormula(index) {

    if (index === 0) return 0;
    if (index === 1) return xpFormula(index-1) + 100;
    if (index === 2) return xpFormula(index-1) + 200;
    if (index === 3) return xpFormula(index-1) + 340;
    if (index > 3 && index < 24) return xpFormula(index-1) + xpFormulaNext(index-3);
    if (index === 24) return xpFormula(index-1) + 1;

  }
  
  function xpFormulaNext(index) {

    if (index === 0) return 340;
    else return Math.ceil(xpFormulaNext(index-1) * 1.5);

  }

  const newXPTable = [];
  for (let i = 0; i <= 24; i++) {
    if (i === 0) {
      newXPTable.push(0);
    } else {
      newXPTable.push(xpFormula(i));
    }
  }
  CONFIG.DND5E.CHARACTER_EXP_LEVELS = newXPTable;
});



//
// Proficiency Bonus
//
Hooks.once("init", () => {
  const Actor5e = CONFIG.Actor.documentClass;

  const original = Actor5e.prototype.prepareDerivedData;

  Actor5e.prototype.prepareDerivedData = function () {
    original.call(this);

    if (this.type !== "character") return;

    const level = this.system.details.level ?? 0;

    this.system.attributes.prof = Math.ceil(level / 5) + 1;
  };
});




//
// MOVEMENT AP
//
Hooks.on("preMoveToken", /*async*/ (document, movement, operation) => {

  if (!game.combat)
  {
    const actor = document.actor;
    if (!actor) return;
    const movementItem = actor.items.find(i => i.name === "Movement AP");
    if (!movementItem) return;
    movementItem.update({
      "system.uses.spent": 0
    });
    return;
  }
  const actor = document.actor;
  if (!actor) return;

  const movementItem = actor.items.find(i => i.name === "Movement AP");
  if (!movementItem) return;

  const speed = actor.system.attributes.movement.walk || 0;
  if (!speed) return;

  const currentUses = movementItem.system.uses.value;
  const spentUses = movementItem.system.uses.spent;
  let remaining = actor.getFlag(CPTSHAPE_MODULE_ID, "map.remaining") || 0;

  // ✅ movement.distance hazır geliyor
  const distance = movement.passed.distance;

  console.log(distance, movement);

  if (!distance || distance <= 0) return;

  let apCostRaw = distance / speed;

  // Önce remaining harca
  if (remaining >= apCostRaw) {
    remaining -= apCostRaw;
    actor.setFlag(CPTSHAPE_MODULE_ID, "map.remaining", remaining);
    return;
  }

  apCostRaw -= remaining;
  remaining = 0;

  const apToSpend = Math.ceil(apCostRaw);

  if (currentUses < apToSpend) {
    ui.notifications.warn("Not enough Movement AP!");
    return false; // 🔥 HAREKET GERÇEKTEN ENGELLENİR
  }

  /*await*/ movementItem.update({
    "system.uses.spent": spentUses + apToSpend
  });

  const overpay = apToSpend - apCostRaw;
  remaining = overpay;

  /*await*/ actor.setFlag(CPTSHAPE_MODULE_ID, "map.remaining", remaining);
});
Hooks.on("updateCombat", async (combat, changed) => {
  if (!("turn" in changed)) return;

  const combatant = combat.combatant;
  if (!combatant?.actor) return;

  const actor = combatant.actor;

  await actor.setFlag(CPTSHAPE_MODULE_ID, "map.remaining", 0);
});





//
// AP UI
//
class APHud extends Application {
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      id: "ap-hud",
      title: "Action Points",
      template: null,
      popOut: true,
      resizable: false,
      width: 220,
      height: "auto"
    });
  }

  getData() {
    const token = canvas.tokens.controlled[0];
    if (!token) return {};

    const actor = token.actor;

    const movement = actor.items.find(i => i.name === "Movement AP");
    const combat   = actor.items.find(i => i.name === "Combat AP");

    if (!movement || !combat) return {};

    return {
      movementValue: movement.system.uses.value,
      movementMax: movement.system.uses.max,
      mapRecovery: actor.system.ulunavir?.map?.recovery?.value ?? 0,
      combatValue: combat.system.uses.value,
      combatMax: combat.system.uses.max,
      capRecovery: actor.system.ulunavir?.cap?.recovery?.value ?? 0
    };
  }

  async _renderInner(data) {
    return `
      <div style="padding:10px">
        <div><b>Combat:</b> ${data.combatValue ?? "-"} / ${data.combatMax ?? "-"} (Recovery: ${data.capRecovery ?? "-"})</div>
        <div><b>Movement:</b> ${data.movementValue ?? "-"} / ${data.movementMax ?? "-"} (Recovery: ${data.mapRecovery ?? "-"})</div>
      </div>
    `;
  }
}

const apHud = new APHud();

Hooks.on("controlToken", (token, controlled) => {
  if (!controlled) {
    apHud.close();
    return;
  }
  apHud.render(true);
});

Hooks.on("updateItem", (item) => {
  const controlled = canvas.tokens.controlled[0];
  if (!controlled) return;
  if (item.actor?.id !== controlled.actor.id) return;

  apHud.render(false);
});




