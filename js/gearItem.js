// GEAR ITEM //////////////////////////////////////////////////////////////////////////////////////////////////////
/* Represents one individual piece of equipment available to the user.

INFO: A GearItem stores the information required to display and identify one piece of Helmet, Armour or Cape equipment

NOTE: GearItem does not know which equipment slot it belongs to and the EquippedGear object manages the list of items for its slot
*/

export class GearItem {

    // Display name of gear item
    name;

    // Image path of gear item
    image;

    // NOTE: The image is optional because the placeholder version of the app does not use images
    //       It will also be left as a backup in case the image is not available for a specific gear item
    constructor(name, image = null) {

        // Name must be a non-empty string.
        if (typeof name !== 'string' || name.trim() === '') {
            throw new Error(
                "Invalid name: Must be a non-empty string."
            );
        }

        this.name = name;

        // Image is optional because the placeholder version does not use images.
        this.image = image;
    }
}