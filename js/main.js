// MAIN //////////////////////////////////////////////////////////////////////////////////////////////////////////
/* Application entry point. This module starts the interface after the DOM is ready,
and it renders the active equipment sections, and then connects the sidebar and information cards.

*/

import { equipment } from './state.js';
import { loadSavedPresets } from './presets.js';

// PLACEHOLDER DATA /////////////////////////
import { loadPlaceholderData } from './placeholderData.js';

import {
    renderSection,
    updateEquippedLabel
} from './renderer.js';

import { initSidebar } from './sidebar.js';

import { initInfoCards } from './infoCards.js';

// Wait until index.html has created all required DOM elements before initialising
document.addEventListener('DOMContentLoaded', () => {

    // USE PLACEHOLDER DATA //////////////////////////
    loadPlaceholderData();

    // Load any saved presets
    loadSavedPresets();

    // Render Helmet, Armour and Cape sections
    Object.keys(equipment).forEach(slot => {

        // Build the entry grid for this equipment category
        renderSection(slot);

        // Update the sidebar gear label to match the initial selection for this slot (item index 0)
        updateEquippedLabel(slot);
    });

    // Render the Presets section
    renderSection('presets');

    // Connect all sidebar interactions after the required elements have been rendered
    initSidebar();

    // Connect info card controls
    initInfoCards();
});