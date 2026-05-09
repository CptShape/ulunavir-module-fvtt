// Add a new Ability
Hooks.once("init", () => {
  CONFIG.DND5E.abilities.lck = {
    label: "Luck",
    abbreviation: "lck",
    fullKey: "luck", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    type: "mental", // mental or physical
    defaults: {vehicle: 0}, // Optional
    improvement: false // Explicitly set this to 'false' to prevent it showing up for ASIs.
  };
});

// Add a new Skill
Hooks.once("init", () => {
  delete CONFIG.DND5E.skills.ani;
  delete CONFIG.DND5E.skills.inv;
  delete CONFIG.DND5E.skills.med;
  delete CONFIG.DND5E.skills.rel;
  delete CONFIG.DND5E.skills.sur;

  CONFIG.DND5E.skills.nature = {
    label: "Nature",
    ability: "wis",
    fullKey: "nature", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.intimidation = {
    label: "Intimidation",
    ability: "str",
    fullKey: "intimidation", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.force = {
    label: "Force",
    ability: "str",
    fullKey: "force", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.resilience = {
    label: "Resilience",
    ability: "con",
    fullKey: "resilience", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.endurance = {
    label: "Endurance",
    ability: "con",
    fullKey: "endurance", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.paintolerance = {
    label: "Pain Tolerance",
    ability: "con",
    fullKey: "paintolerance", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
  CONFIG.DND5E.skills.luckycharm = {
    label: "Lucky Charm",
    ability: "lck",
    fullKey: "luckycharm", // Full key used in enrichers
    reference: "", // UUID of journal entry page for rich tooltips
    icon: "" // Icon used in favorites on new character sheet
  };
});




// featureTypes
Hooks.once("init", () => {
  CONFIG.DND5E.featureTypes.divinegear = {
    label: "Divine Gear"
  };
  CONFIG.DND5E.featureTypes.divinegear.subtypes = {
    first: "1st-Degree",
    second: "2nd-Degree",
    third: "3rd-Degree"
  };
});
/* örnek kullanım
if (item.type === "feat" && item.system.type.value === "divinegear") {
  console.log("This is a Divine Gear feature");
}

if (
  item.type === "feat" &&
  item.system.type.value === "divinegear" &&
  item.system.type.subtype === "second"
) {
  console.log("This is a 2nd-Degree Divine Gear");
}
*/








// Adds a new "Blood Curse" class feature type
Hooks.once("init", () => {
  CONFIG.DND5E.featureTypes.class.subtypes.bloodCurse = "Blood Curse";
});

// Adds in a new feature type, similar to "Class Feature" called "Martial Exploit", with 3 different subtypes for it.
Hooks.once("init", () => {
  CONFIG.DND5E.featureTypes.marexploit = {
    label: "Martial Exploit",
    subtypes: {
      first: "1st-Degree",
      second: "2nd-Degree",
      third: "3rd-Degree"
    }
  };
});