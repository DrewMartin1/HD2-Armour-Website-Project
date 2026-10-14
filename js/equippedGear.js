// EQUIPPED GEAR //////////////////////////////////////////////////////////////////////////////////////////////////
/* Represents one equipment slot and stores all state associated with that slot.

INFO: An EquippedGear object represents either a Helmet, Armour or Cape slot.
      It stores the available gear, the currently equipped gear index and the current lock state.

NOTE: The class does not directly modify the HTML. UI changes are handled by the renderer and sidebar modules.
*/

export class EquippedGear {

    // Helmet, Armour or Cape.
    gearType;

    // List of available gear for the specified gearType.
    gearList = [];

    // The index of the currently equipped item.
    gearIndex;

    // Boolean indicating whether the gear is locked or unlocked.
    isLocked;

    constructor(gearType, gearList) {

        // gearType must be one of the following strings: 'helmet', 'armour', 'cape'.
        if (!['helmet', 'armour', 'cape'].includes(gearType)) {
            throw new Error(
                "Invalid gearType: Must be 'helmet', 'armour', or 'cape'."
            );
        }

        this.gearType = gearType;

        // gearList must be an array.
        if (!Array.isArray(gearList)) {
            throw new Error(
                "Invalid gearList: Must be an array."
            );
        }

        this.gearList = gearList;

        // gearIndex is defaulted to index 0.
        this.gearIndex = 0;

        // Locked state is defaulted to unlocked.
        this.isLocked = false;
    }

    // Switch the lock state of the gear.
    toggleLock() {
        this.isLocked = !this.isLocked;

        // Return the new state so the calling module can update the UI.
        return this.isLocked;
    }

    // Change the index of the equipped gear.
    // NOTE: This method does not validate the index against the available gear data.
    //       The gear index will not be changed if the gear is locked.
    changeGearIndex(newIndex) {

        // Check if the gear is locked; if so, do not change the index.
        if (this.isLocked) {
            return;
        }

        // Validate that the new index is a non-negative number.
        if (typeof newIndex !== 'number' || newIndex < 0) {
            throw new Error(
                "Invalid gearIndex: Must be a non-negative number."
            );
        }

        this.gearIndex = newIndex;
    }
}