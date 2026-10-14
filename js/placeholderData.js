// PLACEHOLDER DATA //////////////////////////////////////////////////////////////////////////////////////////////
/* Contains the temporary data until real data is implemented

*/

import { equipment } from './state.js';
import { GearItem } from './gearItem.js';

// Placeholder data gear entries
const PLACEHOLDER_ENTRIES = [
    new GearItem('Style 1'),
    new GearItem('Style 2'),
    new GearItem('Style 3')
];

// Populate each equipment slot with the placeholder gear
export function loadPlaceholderData() {

    equipment.helmet.gearList = PLACEHOLDER_ENTRIES.map(
        entry => new GearItem(entry.name, entry.image)
    );

    equipment.armour.gearList = PLACEHOLDER_ENTRIES.map(
        entry => new GearItem(entry.name, entry.image)
    );

    equipment.cape.gearList = PLACEHOLDER_ENTRIES.map(
        entry => new GearItem(entry.name, entry.image)
    );
}