// GEAR ///////////////////////////////////////////////////////////////////////////////////////////////////////////
/* This file contains functions for changing equipment [Helmet, Armour, Cape].

NOTE: The actual equipment state and rules are handled by EquippedGear
      This module provides functions for other modules to interact with the equipment without directly modifying it
*/

import { equipment } from './state.js';

// Select one item for a slot (unless slot is locked)
export function selectGear(slot, index) {

    // Ignore invalid equipment slot names.
    if (!equipment[slot]) {
        return;
    }

    // EquippedGear handles the lock check and index update
    equipment[slot].changeGearIndex(index);
}

// Toggle the lock state of one equipment slot
// NOTE: slot must be one of the following strings: 'helmet', 'armour', or 'cape'
export function toggleSlotLock(slot) {

    // Ignore invalid equipment slot names.
    if (!equipment[slot]) {
        return false;
    }

    // EquippedGear handles the actual lock state.
    return equipment[slot].toggleLock();
}