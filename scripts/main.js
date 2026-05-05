/*

Hooks.on("init", () => {
  console.log("Ulunavir Derived System | Init");

  const Actor5e = game.dnd5e.documents.Actor5e;

  class UlunavirActor extends Actor5e {

    prepareDerivedData() {
      super.prepareDerivedData();

      const data = this.system;

      // ----------------------------
      // SAFE NAMESPACE INIT
      // ----------------------------
      data.ulunavir ??= {};
      data.ulunavir.ship ??= {};

      data.ulunavir.ship.crew ??= {};
      data.ulunavir.ship.crew.current ??= {};
      data.ulunavir.ship.crew.current.bonus ??= 0;
      data.ulunavir.ship.crew.current.value ??= 0;
      data.ulunavir.ship.crew.ideal ??= {};
      data.ulunavir.ship.crew.ideal.bonus ??= 0;
      data.ulunavir.ship.crew.ideal.value ??= 0;
      data.ulunavir.ship.crew.missing ??= {};
      data.ulunavir.ship.crew.missing.bonus ??= 0;
      data.ulunavir.ship.crew.missing.value ??= 0;

      data.ulunavir.ship.durability ??= {};
      data.ulunavir.ship.durability.current ??= {};
      data.ulunavir.ship.durability.current.bonus ??= 0;
      data.ulunavir.ship.durability.current.value ??= 0;
      data.ulunavir.ship.durability.max ??= {};
      data.ulunavir.ship.durability.max.bonus ??= 0;
      data.ulunavir.ship.durability.max.value ??= 0;

      data.ulunavir.ship.speed ??= {};
      data.ulunavir.ship.speed.bonus ??= 0;
      data.ulunavir.ship.speed.value ??= 0;

      data.ulunavir.ship.cargo ??= {};
      data.ulunavir.ship.cargo.current ??= {};
      data.ulunavir.ship.cargo.current.bonus ??= 0;
      data.ulunavir.ship.cargo.current.value ??= 0;
      data.ulunavir.ship.cargo.max ??= {};
      data.ulunavir.ship.cargo.max.bonus ??= 0;
      data.ulunavir.ship.cargo.max.value ??= 0;
      data.ulunavir.ship.cargo.encumbrance ??= {};
      data.ulunavir.ship.cargo.encumbrance.bonus ??= 0;
      data.ulunavir.ship.cargo.encumbrance.value ??= 0;
      data.ulunavir.ship.cargo.mandatory ??= {};
      data.ulunavir.ship.cargo.mandatory.bonus ??= 0;
      data.ulunavir.ship.cargo.mandatory.value ??= 0;

      data.ulunavir.ship.cannon ??= {};
      data.ulunavir.ship.cannon.current ??= {};
      data.ulunavir.ship.cannon.current.bonus ??= 0;
      data.ulunavir.ship.cannon.current.value ??= 0;
      data.ulunavir.ship.cannon.damage ??= {};
      data.ulunavir.ship.cannon.damage.bonus ??= 0;
      data.ulunavir.ship.cannon.damage.value ??= 0;

      data.ulunavir.cap ??= {};
      data.ulunavir.cap.max ??= {};
      data.ulunavir.cap.max.bonus ??= 0;
      data.ulunavir.cap.max.value ??= 0;
      data.ulunavir.cap.recovery ??= {};
      data.ulunavir.cap.recovery.bonus ??= 0;
      data.ulunavir.cap.recovery.value ??= 0;

      data.ulunavir.map ??= {};
      data.ulunavir.map.max ??= {};
      data.ulunavir.map.max.bonus ??= 0;
      data.ulunavir.map.max.value ??= 0;
      data.ulunavir.map.recovery ??= {};
      data.ulunavir.map.recovery.bonus ??= 0;
      data.ulunavir.map.recovery.value ??= 0;

      const ship = data.ulunavir.ship;
      const crew = ship.crew;
      const cargo = ship.cargo;
      const cap = data.ulunavir.cap;
      const map = data.ulunavir.map;


      // Static
      crew.ideal.value = crew.ideal.bonus + (0);
      ship.cannon.current.value = ship.cannon.current.bonus + (0);
      ship.cannon.damage.value = ship.cannon.damage.bonus + (0);
      ship.durability.max.value = ship.durability.max.bonus + (0);
      ship.speed.value = ship.speed.bonus + (0);
      ship.cargo.max.value = ship.cargo.max.bonus + (0);

      // Dynamic
      crew.current.value = crew.current.bonus + (0);
      ship.cargo.current.value = ship.cargo.current.bonus + (0);
      ship.durability.current.value = ship.durability.current.bonus + (0);

      // Derived
      crew.missing.value = crew.missing.bonus + (Math.max(0, (crew.ideal.value ?? 0) - (crew.current.value ?? 0)));
      cargo.encumbrance.value = cargo.encumbrance.bonus + (Math.max(0, ((cargo.current.value ?? 0) - (cargo.max.value ?? 0))) / 1000);
      cargo.current.value = cargo.current.bonus + ((ship.cannon.current.value ?? 0) * 2000);
      cargo.mandatory.value = cargo.mandatory.bonus + ((crew.current.value ?? 0) * 500);
      cap.recovery.value = cap.recovery.bonus + (Math.floor(Math.max(0, ((crew.current.value ?? 0) - (crew.ideal.value ?? 0))) / 10));
      cap.max.value = cap.max.bonus + (Math.floor(Math.max(0, ((crew.current.value ?? 0) - (crew.ideal.value ?? 0))) / 10));
      map.recovery.value = map.recovery.bonus + (Math.max(0, ship.speed.value - 7));
      map.max.value = map.max.bonus + (Math.max(0, ship.speed.value - 7));
    }
  }

  CONFIG.Actor.documentClass = UlunavirActor;
});
*/


/*
Hooks.on("init", () => {
  console.log("Ulunavir Derived System | Init");

  const Actor5e = game.dnd5e?.documents?.Actor5e;
  if (!Actor5e) {
    console.warn("Ulunavir System | D&D5e Actor5e not found");
    return;
  }

  class UlunavirActor extends Actor5e {
    prepareDerivedData() {
      super.prepareDerivedData();

      const data = this.system;

      // ----------------------------
      // HELPERS
      // ----------------------------
      const ensure = (obj, key, fallback) => {
        if (obj[key] === undefined) obj[key] = fallback;
        return obj[key];
      };

      const ensureAttr = (root, path) => {
        const parts = path.split(".");
        let current = root;

        for (let i = 0; i < parts.length - 1; i++) {
          current = ensure(current, parts[i], {});
        }

        const last = parts[parts.length - 1];
        current[last] ??= {};
        current[last].value ??= 0;
        current[last].bonus ??= 0;
        current[last].total ??= 0;

        return current[last];
      };

      const updateTotal = (attr) => {
        attr.total = (Number(attr.value) || 0) + (Number(attr.bonus) || 0);
      };

      // ----------------------------
      // INIT ROOTS
      // ----------------------------
      data.ulunavir ??= {};
      data.ulunavir.ship ??= {};
      data.ulunavir.cap ??= {};
      data.ulunavir.map ??= {};

      // ----------------------------
      // INIT ALL ATTRIBUTES
      // Every attr always has value/bonus/total
      // ----------------------------
      const attrs = {
        crewIdeal: ensureAttr(data, "ulunavir.ship.crew.ideal"),
        crewCurrent: ensureAttr(data, "ulunavir.ship.crew.current"),
        crewMissing: ensureAttr(data, "ulunavir.ship.crew.missing"),

        durabilityCurrent: ensureAttr(data, "ulunavir.ship.durability.current"),
        durabilityMax: ensureAttr(data, "ulunavir.ship.durability.max"),

        speed: ensureAttr(data, "ulunavir.ship.speed"),

        cargoCurrent: ensureAttr(data, "ulunavir.ship.cargo.current"),
        cargoMax: ensureAttr(data, "ulunavir.ship.cargo.max"),
        cargoEncumbrance: ensureAttr(data, "ulunavir.ship.cargo.encumbrance"),
        cargoMandatory: ensureAttr(data, "ulunavir.ship.cargo.mandatory"),

        cannonCurrent: ensureAttr(data, "ulunavir.ship.cannon.current"),
        cannonDamage: ensureAttr(data, "ulunavir.ship.cannon.damage"),

        capMax: ensureAttr(data, "ulunavir.cap.max"),
        capRecovery: ensureAttr(data, "ulunavir.cap.recovery"),

        mapMax: ensureAttr(data, "ulunavir.map.max"),
        mapRecovery: ensureAttr(data, "ulunavir.map.recovery")
      };

      // ----------------------------
      // DEFAULT NON-DERIVED VALUES
      // If no formula exists, value stays 0
      // AE can still modify bonus, and total will work
      // ----------------------------
      attrs.crewIdeal.value ??= 0;
      attrs.crewCurrent.value ??= 0;
      attrs.durabilityCurrent.value ??= 0;
      attrs.durabilityMax.value ??= 0;
      attrs.speed.value ??= 0;
      attrs.cargoMax.value ??= 0;
      attrs.cannonCurrent.value ??= 0;
      attrs.cannonDamage.value ??= 0;

      // ----------------------------
      // FIRST PASS TOTALS
      // Needed so derived stats can depend on modified source stats
      // ----------------------------
      for (const attr of Object.values(attrs)) {
        updateTotal(attr);
      }

      // ----------------------------
      // DERIVED VALUES
      // value = formula result only
      // total = value + bonus after formulas are done
      // ----------------------------
      attrs.crewMissing.value =
        Math.max(0, attrs.crewIdeal.total - attrs.crewCurrent.total);

      attrs.cargoCurrent.value =
        attrs.cannonCurrent.total * 2000;

      attrs.cargoMandatory.value =
        attrs.crewCurrent.total * 500;

      attrs.cargoEncumbrance.value =
        Math.max(0, (attrs.cargoCurrent.total - attrs.cargoMax.total) / 1000);

      attrs.capRecovery.value =
        Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));

      attrs.capMax.value =
        Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));

      attrs.mapRecovery.value =
        Math.max(0, attrs.speed.total - 7);

      attrs.mapMax.value =
        Math.max(0, attrs.speed.total - 7);

      // ----------------------------
      // FINAL PASS TOTALS
      // So every attribute always has total = value + bonus
      // ----------------------------
      for (const attr of Object.values(attrs)) {
        updateTotal(attr);
      }
    }
  }

  CONFIG.Actor.documentClass = UlunavirActor;
});
*/









/*

Hooks.on("init", () => {
  console.log("Ulunavir Derived System | Init");

  const Actor5e = game.dnd5e?.documents?.Actor5e;
  if (!Actor5e) {
    console.warn("Ulunavir System | D&D5e Actor5e not found");
    return;
  }

  class UlunavirActor extends Actor5e {

    // ----------------------------
    // HELPERS (class level)
    // ----------------------------
    _ensureAttr(root, path) {
      const parts = path.split(".");
      let current = root;

      for (let i = 0; i < parts.length - 1; i++) {
        current[parts[i]] ??= {};
        current = current[parts[i]];
      }

      const last = parts[parts.length - 1];
      current[last] ??= {};
      current[last].value ??= 0;
      current[last].bonus ??= 0;
      current[last].total ??= 0;

      return current[last];
    }

    _updateTotal(attr) {
      attr.total = (Number(attr.value) || 0) + (Number(attr.bonus) || 0);
    }

    // ----------------------------
    // PREPARE BASE DATA
    // Runs BEFORE Active Effects
    // ----------------------------
    prepareBaseData() {
      super.prepareBaseData();

      const data = this.system;

      // Init roots
      data.ulunavir ??= {};
      data.ulunavir.ship ??= {};
      data.ulunavir.cap ??= {};
      data.ulunavir.map ??= {};

      // Init all attributes
      this._ulunavirAttrs = {
        crewIdeal: this._ensureAttr(data, "ulunavir.ship.crew.ideal"),
        crewCurrent: this._ensureAttr(data, "ulunavir.ship.crew.current"),
        crewMissing: this._ensureAttr(data, "ulunavir.ship.crew.missing"),

        durabilityCurrent: this._ensureAttr(data, "ulunavir.ship.durability.current"),
        durabilityMax: this._ensureAttr(data, "ulunavir.ship.durability.max"),

        speed: this._ensureAttr(data, "ulunavir.ship.speed"),

        cargoCurrent: this._ensureAttr(data, "ulunavir.ship.cargo.current"),
        cargoMax: this._ensureAttr(data, "ulunavir.ship.cargo.max"),
        cargoEncumbrance: this._ensureAttr(data, "ulunavir.ship.cargo.encumbrance"),
        cargoMandatory: this._ensureAttr(data, "ulunavir.ship.cargo.mandatory"),

        cannonCurrent: this._ensureAttr(data, "ulunavir.ship.cannon.current"),
        cannonDamage: this._ensureAttr(data, "ulunavir.ship.cannon.damage"),

        capMax: this._ensureAttr(data, "ulunavir.cap.max"),
        capRecovery: this._ensureAttr(data, "ulunavir.cap.recovery"),

        mapMax: this._ensureAttr(data, "ulunavir.map.max"),
        mapRecovery: this._ensureAttr(data, "ulunavir.map.recovery")
      };

      // Calculate first-pass totals for non-derived attributes
      // These will be available when AE resolves
      const attrs = this._ulunavirAttrs;

      this._updateTotal(attrs.crewIdeal);
      this._updateTotal(attrs.crewCurrent);
      this._updateTotal(attrs.durabilityCurrent);
      this._updateTotal(attrs.durabilityMax);
      this._updateTotal(attrs.speed);
      this._updateTotal(attrs.cargoMax);
      this._updateTotal(attrs.cannonCurrent);
      this._updateTotal(attrs.cannonDamage);

      // Calculate derived values that other things might need
      attrs.crewMissing.value = Math.max(0, attrs.crewIdeal.total - attrs.crewCurrent.total);
      this._updateTotal(attrs.crewMissing);

      attrs.cargoCurrent.value = attrs.cannonCurrent.total * 2000;
      this._updateTotal(attrs.cargoCurrent);

      attrs.cargoMandatory.value = attrs.crewCurrent.total * 500;
      this._updateTotal(attrs.cargoMandatory);

      attrs.cargoEncumbrance.value = Math.max(0, (attrs.cargoCurrent.total - attrs.cargoMax.total) / 1000);
      this._updateTotal(attrs.cargoEncumbrance);

      attrs.capRecovery.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      this._updateTotal(attrs.capRecovery);

      attrs.capMax.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      this._updateTotal(attrs.capMax);

      attrs.mapRecovery.value = Math.max(0, attrs.speed.total - 7);
      this._updateTotal(attrs.mapRecovery);

      attrs.mapMax.value = Math.max(0, attrs.speed.total - 7);
      this._updateTotal(attrs.mapMax);
    }

    // ----------------------------
    // PREPARE DERIVED DATA
    // Runs AFTER Active Effects
    // Recalculate in case AE modified .bonus fields
    // ----------------------------
    prepareDerivedData() {
      super.prepareDerivedData();

      const attrs = this._ulunavirAttrs;
      if (!attrs) return;

      // Recalculate all totals (AE may have changed .bonus)
      this._updateTotal(attrs.crewIdeal);
      this._updateTotal(attrs.crewCurrent);
      this._updateTotal(attrs.durabilityCurrent);
      this._updateTotal(attrs.durabilityMax);
      this._updateTotal(attrs.speed);
      this._updateTotal(attrs.cargoMax);
      this._updateTotal(attrs.cannonCurrent);
      this._updateTotal(attrs.cannonDamage);

      // Recalculate derived values with updated totals
      attrs.crewMissing.value = Math.max(0, attrs.crewIdeal.total - attrs.crewCurrent.total);
      this._updateTotal(attrs.crewMissing);

      attrs.cargoCurrent.value = attrs.cannonCurrent.total * 2000;
      this._updateTotal(attrs.cargoCurrent);

      attrs.cargoMandatory.value = attrs.crewCurrent.total * 500;
      this._updateTotal(attrs.cargoMandatory);

      attrs.cargoEncumbrance.value = Math.max(0, (attrs.cargoCurrent.total - attrs.cargoMax.total) / 1000);
      this._updateTotal(attrs.cargoEncumbrance);

      attrs.capRecovery.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      this._updateTotal(attrs.capRecovery);

      attrs.capMax.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      this._updateTotal(attrs.capMax);

      attrs.mapRecovery.value = Math.max(0, attrs.speed.total - 7);
      this._updateTotal(attrs.mapRecovery);

      attrs.mapMax.value = Math.max(0, attrs.speed.total - 7);
      this._updateTotal(attrs.mapMax);
    }
  }

  CONFIG.Actor.documentClass = UlunavirActor;
});

*/




Hooks.on("init", () => {
  console.log("Ulunavir Derived System | Init");

  const Actor5e = game.dnd5e?.documents?.Actor5e;
  if (!Actor5e) {
    console.warn("Ulunavir System | D&D5e Actor5e not found");
    return;
  }

  class UlunavirActor extends Actor5e {
    prepareDerivedData() {
      super.prepareDerivedData();

      const data = this.system;

      // ----------------------------
      // INITIALIZATION
      // ----------------------------
      data.ulunavir ??= {};
      data.ulunavir.ship ??= {};
      data.ulunavir.cap ??= {};
      data.ulunavir.map ??= {};

      // Helper to ensure attribute structure
      const ensureAttr = (path) => {
        const parts = path.split(".");
        let current = data;

        for (let i = 0; i < parts.length - 1; i++) {
          current[parts[i]] ??= {};
          current = current[parts[i]];
        }

        const last = parts[parts.length - 1];
        current[last] ??= {};
        current[last].value ??= 0;
        current[last].bonus ??= 0;
        current[last].total ??= 0;

        return current[last];
      };

      // Initialize all attributes
      const attrs = {
        crewIdeal: ensureAttr("ulunavir.ship.crew.ideal"),
        crewCurrent: ensureAttr("ulunavir.ship.crew.current"),
        crewMissing: ensureAttr("ulunavir.ship.crew.missing"),

        durabilityCurrent: ensureAttr("ulunavir.ship.durability.current"),
        durabilityMax: ensureAttr("ulunavir.ship.durability.max"),

        speed: ensureAttr("ulunavir.ship.speed"),

        cargoCurrent: ensureAttr("ulunavir.ship.cargo.current"),
        cargoMax: ensureAttr("ulunavir.ship.cargo.max"),
        cargoEncumbrance: ensureAttr("ulunavir.ship.cargo.encumbrance"),
        cargoMandatory: ensureAttr("ulunavir.ship.cargo.mandatory"),

        cannonCurrent: ensureAttr("ulunavir.ship.cannon.current"),
        cannonDamage: ensureAttr("ulunavir.ship.cannon.damage"),

        capMax: ensureAttr("ulunavir.cap.max"),
        capRecovery: ensureAttr("ulunavir.cap.recovery"),

        mapMax: ensureAttr("ulunavir.map.max"),
        mapRecovery: ensureAttr("ulunavir.ship.map.recovery")
      };

      // ----------------------------
      // STEP 1: Calculate base totals
      // (AE may have already modified .bonus)
      // ----------------------------
      const updateTotal = (attr) => {
        attr.total = (Number(attr.value) || 0) + (Number(attr.bonus) || 0);
      };

      // Update all non-derived attributes
      updateTotal(attrs.crewIdeal);
      updateTotal(attrs.crewCurrent);
      updateTotal(attrs.durabilityCurrent);
      updateTotal(attrs.durabilityMax);
      updateTotal(attrs.speed);
      updateTotal(attrs.cargoMax);
      updateTotal(attrs.cannonCurrent);
      updateTotal(attrs.cannonDamage);

      // ----------------------------
      // STEP 2: Calculate derived values
      // ----------------------------
      attrs.crewMissing.value = Math.max(0, attrs.crewIdeal.total - attrs.crewCurrent.total);
      updateTotal(attrs.crewMissing);

      attrs.cargoCurrent.value = attrs.cannonCurrent.total * 2000;
      updateTotal(attrs.cargoCurrent);

      attrs.cargoMandatory.value = attrs.crewCurrent.total * 500;
      updateTotal(attrs.cargoMandatory);

      attrs.cargoEncumbrance.value = Math.max(0, (attrs.cargoCurrent.total - attrs.cargoMax.total) / 1000);
      updateTotal(attrs.cargoEncumbrance);

      attrs.capRecovery.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      updateTotal(attrs.capRecovery);

      attrs.capMax.value = Math.floor(Math.max(0, (attrs.crewCurrent.total - attrs.crewIdeal.total) / 10));
      updateTotal(attrs.capMax);

      attrs.mapRecovery.value = Math.max(0, attrs.speed.total - 7);
      updateTotal(attrs.mapRecovery);

      attrs.mapMax.value = Math.max(0, attrs.speed.total - 7);
      updateTotal(attrs.mapMax);

      // ----------------------------
      // STEP 3: Apply cross-attribute effects
      // (This happens AFTER AE resolution)
      // ----------------------------
      this._applyCrossAttributeEffects(attrs);
    }

    // ----------------------------
    // CROSS-ATTRIBUTE EFFECTS
    // This is where you define how one attribute affects another
    // ----------------------------
    _applyCrossAttributeEffects(attrs) {
      // Example: HP bonus from durability.max.total
      // We need to find the HP attribute and modify it
      // This is a generic approach - you'll need to adapt to your system

      // If you want durability.max.total to affect HP:
      // 1. Get the current HP bonus
      // 2. Add durability.max.total to it
      // 3. Store it back

      // But we need to know where HP is stored in your system
      // For D&D 5e, it's typically: system.attributes.hp

      const hp = this.system.attributes?.hp;
      if (hp) {
        // Calculate how much HP bonus comes from durability
        const durabilityBonus = attrs.durabilityMax.total;

        // Store this as a separate field so it doesn't conflict
        hp.durabilityBonus = durabilityBonus;

        // If you want to add it to overall HP bonus:
        // hp.bonuses.overall = (hp.bonuses.overall || 0) + durabilityBonus;
      }
    }
  }

  CONFIG.Actor.documentClass = UlunavirActor;
});