
 // PRESETS //////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    Stores, loads and applies saved equipment presets.

    INFO:
    - Each preset stores its name and the names of the equipped helmet,
      armour and cape.
    - Presets are saved in localStorage so they persist between visits.
    - The exported savedPresets array can be used by the renderer to
      display the saved presets in the sidebar.
*/


import { equipment } from './state.js';

// The localStorage key used to store saved presets in browser
const SAVED_PRESETS_KEY = 'hd2_saved_presets';

const PRESET_NAME_MAX_LENGTH = 20;

// Shared list of saved presets.
export const savedPresets = [];

// Load Saved Presets: Reads presets from localStorage and updates the shared array and returns it for main.js to initialise the application
export function loadSavedPresets() {
    try {
        const storedPresets = localStorage.getItem(SAVED_PRESETS_KEY);
        const parsedPresets = storedPresets ? JSON.parse(storedPresets) : [];

        // Reject invalid stored data
        const validPresets = Array.isArray(parsedPresets)
            ? parsedPresets.filter(preset =>
                preset &&
                typeof preset.name === 'string'
            )
            : [];

        // Update the existing array without replacing its reference
        savedPresets.splice(0, savedPresets.length, ...validPresets);

    } catch (error) {
        console.error('Could not load saved presets:', error);
        savedPresets.length = 0;
    }

    return savedPresets;
}

// Save Current Preset: Saves the current equipment selection as a new preset with the given name
// NOTE: Returns null if the name is invalid, if any equipment slot is empty, or if saving to localStorage fails
export function saveCurrentPreset(name) {
    // Remove whitespace from the beginning and end of the name.
    const presetName = typeof name === 'string' ? name.trim() : '';

    // Require a name that fits the input's character limit.
    if (!presetName || presetName.length > PRESET_NAME_MAX_LENGTH) {
        return null;
    }

    // Find the currently equipped item in each slot.
    const helmet = equipment.helmet.gearList[
        equipment.helmet.gearIndex
    ];

    const armour = equipment.armour.gearList[
        equipment.armour.gearIndex
    ];

    const cape = equipment.cape.gearList[
        equipment.cape.gearIndex
    ];

    // Do not save an incomplete preset if an equipment slot has no item.
    if (!helmet || !armour || !cape) {
        console.error(
            'Could not save preset: one or more equipment slots have no item.'
        );
        return null;
    }

    // Store item names rather than array indexes (in case the catalogue order changes)
    const preset = {
        name: presetName,
        helmet: helmet.name,
        armour: armour.name,
        cape: cape.name
    };

    // Add the new preset to the shared list.
    savedPresets.push(preset);

    // Persist the updated list in the browser.
    try {
        localStorage.setItem(
            SAVED_PRESETS_KEY,
            JSON.stringify(savedPresets)
        );
    } catch (error) {
        // Remove the preset from memory if it could not be persisted.
        savedPresets.pop();
        console.error('Could not save preset:', error);
        return null;
    }

    return preset;
}

// Apply Preset: Equips the items recorded in a preset, leaving locked slots unchanged
// NOTE: Returns false if the preset is invalid or not an object, otherwise returns true
export function applyPreset(preset) {
    if (!preset || typeof preset !== 'object') {
        return false;
    }

    // Match each saved item by name, rather than relying on its old index.
    for (const slot of ['helmet', 'armour', 'cape']) {
        const equipmentSlot = equipment[slot];

        // Keep locked slots unchanged.
        if (equipmentSlot.isLocked) {
            continue;
        }

        const savedItemName = preset[slot];

        // Skip slots without a saved item name.
        if (typeof savedItemName !== 'string') {
            continue;
        }

        const matchingIndex = equipmentSlot.gearList.findIndex(
            item => item.name === savedItemName
        );

        // Skip items that no longer exist in the current catalogue.
        if (matchingIndex !== -1) {
            equipmentSlot.changeGearIndex(matchingIndex);
        }
    }

    return true;
}