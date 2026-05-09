// creatureTypes

Hooks.once("init", () => {
  CONFIG.DND5E.creatureTypes.demon = {
    label: "DEMON",
    plural: "DEMONS",
    icon: "icons/svg/wing.svg",
    detectAlignment: false
  };
});

/* örnek kullanım

Hooks.on("dnd5e.rollDamage", (roll, context) => {
  const target = context?.target?.actor;
  if (!target) return;

  if (target.system.details.type.value === "shardborn") {
    roll.terms.push(new Die({number: 1, faces: 8}));
  }
});

*/





// Delete languages
Hooks.once("init", () => {

  delete CONFIG.DND5E.languages.standard.children.draconic;
  delete CONFIG.DND5E.languages.standard.children.elvish;
  delete CONFIG.DND5E.languages.standard.children.giant;
  delete CONFIG.DND5E.languages.standard.children.gnomish;
  delete CONFIG.DND5E.languages.standard.children.goblin;
  delete CONFIG.DND5E.languages.standard.children.halfling;
  delete CONFIG.DND5E.languages.standard.children.orc;
  delete CONFIG.DND5E.languages.standard.children.dwarvish;

  delete CONFIG.DND5E.languages.exotic.children.aarakocra;
  delete CONFIG.DND5E.languages.exotic.children.abyssal;
  delete CONFIG.DND5E.languages.exotic.children.celestial;
  delete CONFIG.DND5E.languages.exotic.children.deep;
  delete CONFIG.DND5E.languages.exotic.children.druidic;
  delete CONFIG.DND5E.languages.exotic.children.gith;
  delete CONFIG.DND5E.languages.exotic.children.gnoll;
  delete CONFIG.DND5E.languages.exotic.children.infernal;
  delete CONFIG.DND5E.languages.exotic.children.sylvan;
  delete CONFIG.DND5E.languages.exotic.children.cant;
  delete CONFIG.DND5E.languages.exotic.children.undercommon;
  delete CONFIG.DND5E.languages.exotic.children.primordial.children.aquan;
  delete CONFIG.DND5E.languages.exotic.children.primordial.children.auran;
  delete CONFIG.DND5E.languages.exotic.children.primordial.children.ignan;
  delete CONFIG.DND5E.languages.exotic.children.primordial.children.terran;
  delete CONFIG.DND5E.languages.exotic.children.primordial;
});



// Language
Hooks.once("init", () => {
  //CONFIG.DND5E.languages.coolspeech = "Cool Speech";
  CONFIG.DND5E.languages.standard.children.elvish = "Elvish";
  CONFIG.DND5E.languages.standard.children.dwarfish = "Dwarfish";
  CONFIG.DND5E.languages.standard.children.draconic = "Draconic";
  CONFIG.DND5E.languages.standard.children.halflingo = "Halflingo";
  CONFIG.DND5E.languages.standard.children.exmachina = "Ex-Machina";
  CONFIG.DND5E.languages.standard.children.giantish = {
    label: "Giantish",
    children: {
      orc: "Orc",
      ogre: "Ogre",
      minatour: "Minotaur",
      goliath: "Goliath"
    }
  };

  CONFIG.DND5E.languages.exotic.children.ancient = {
    label: "Ancient",
    children: {
      elvishanc: "Ancient Elvish",
      dwarfishanc: "Ancient Dwarfish",
      draconicanc: "Ancient Draconic",
      halflingoanc: "Ancient Halflingo",
      giantishanc: "Ancient Giantish"
    }
  };

  CONFIG.DND5E.languages.exotic.children.mythical = {
    label: "Mythical",
    children: {
      greek: "Greek",
      norse: "Norse",
      bageton: "Bageton"
    }
  };

  CONFIG.DND5E.languages.exotic.children.demonic = "Demonic";
  CONFIG.DND5E.languages.exotic.children.angelic = "Angelic";
  CONFIG.DND5E.languages.exotic.children.void = "Void";
  CONFIG.DND5E.languages.exotic.children.futuristic = "Futuristic";
});

