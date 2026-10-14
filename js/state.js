// STATE //////////////////////////////////////////////////////////////////////////////////////////////////////////
/* Creates and stores the equipment slots used throughout the application.

NOTE: Each EquippedGear object contains its own gear list, equipped index and lock state
*/

import { EquippedGear } from './equippedGear.js';

// Equipment slots that can be selected independently
export const equipment = {
    helmet: new EquippedGear('helmet', []),
    armour: new EquippedGear('armour', []),
    cape: new EquippedGear('cape', [])
};

// Every section that can be opened from the sidebar
export const DRAWER_SECTIONS = [
    'helmet',
    'armour',
    'cape',
    'armourset',
    'presets'
];

// UI state shared between modules
export const appState = {
    currentSection: null,
    sidebarOpen: false
};