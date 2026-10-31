// INFORMATION CARDS /////////////////////////////////////////////////////////////////////////////////////////////
/* Initialises the information card content (Armour Passives and Save Presets)

NOTE: Armour Passive currently displays fixed placeholder content /////////////////////
      Save Presets isnt implemented yet /////////////////
*/

import { saveCurrentPreset } from './presets.js';
import { renderSection } from './renderer.js';

// TEMP PASSIVE INFO //////////////////////////////////////////////////////////////////////////////////////////////////////
// Passive icon
const PASSIVE_ICON_PATH = 'Images/Helldivers-Box-Icon.png';
// Passive title
const PASSIVE_NAME = 'PASSIVE NAME';
// Passive description.
const PASSIVE_DESCRIPTION = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

// PRESET INFO
const PRESET_NAME_MAX_LENGTH = 20;


// Initialise the info card content and it's interactions
export function initInfoCards() {

    // Find card elements for PRESET CARD
    const presetDrawer = document.getElementById('presetDrawer');
    const presetPopoutButton = document.getElementById('presetPopoutButton');
    const presetSaveContent = document.getElementById('presetSaveContent');
    const presetNameInput = document.getElementById('presetNameInput');
    const presetConfirmButton = document.getElementById('presetConfirmButton');
    const presetSavedMessage = document.getElementById('presetSavedMessage');

    // Find card elements for PASSIVE CARD
    const infoDrawer = document.getElementById('infoDrawer');
    const infoPopoutButton = document.getElementById('infoPopoutButton');
    const infoArrowImg = document.getElementById('infoArrowImg');
    const passiveIconImg = document.getElementById('passiveIconImg');
    const passiveNameText = document.getElementById('passiveNameText');
    const passiveDescriptionText = document.getElementById('passiveDescriptionText');

    // Use the existing temp icon and content for the passive card
    passiveIconImg.src = PASSIVE_ICON_PATH;
    passiveIconImg.alt = PASSIVE_NAME;
    passiveNameText.textContent = PASSIVE_NAME;
    passiveDescriptionText.textContent = PASSIVE_DESCRIPTION;

    // Passive Card: Toggle the drawer and synchronise the arrow direction
    infoPopoutButton.addEventListener('click', () => {

        // CSS open card class is toggled and the new state is returned
        const isOpen = infoDrawer.classList.toggle('open');

        // Rotate the arrow only when the drawer has been opened
        infoArrowImg.classList.toggle('rotated', isOpen);
    });

    // Preset Card: Toggle the drawer and reset its content when reopened
    presetPopoutButton.addEventListener('click', () => {
        
        // Toggle the drawer and retrieve its new open state
        const isOpen = presetDrawer.classList.toggle('open');

        // Show the save form whenever the drawer is opened
        if (isOpen) {
            presetSaveContent.style.display = 'flex';
            presetSavedMessage.style.display = 'none';
        }
    });

    // Preset Card: Save the current equipment selection when Confirm is clicked
    presetConfirmButton.addEventListener('click', () => {

        // Trim and store the preset name
        const presetName = presetNameInput.value.trim();

        // Require the user to enter a name before saving
        if (!presetName) {
            presetNameInput.focus();
            return;
        }

        // Save the current equipment selection
        const savedPreset = saveCurrentPreset(presetName);

        // Display an error message if saving failed
        if (!savedPreset) {
            presetSavedMessage.textContent = 'Could not save preset. Try again.';
            presetSavedMessage.style.display = 'flex';
            return;
        }

        // Refresh the Presets section so the new preset appears immediately
        renderSection('presets');

        // Clear the input and hide the save form
        presetNameInput.value = '';
        presetSaveContent.style.display = 'none';

        // Display a confirmation message
        presetSavedMessage.textContent = `Preset "${savedPreset.name}" saved.`;
        presetSavedMessage.style.display = 'flex';
    });
}