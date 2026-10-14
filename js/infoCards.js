// INFORMATION CARDS /////////////////////////////////////////////////////////////////////////////////////////////
/* Initialises the information card content (Armour Passives and Save Presets)

NOTE: Armour Passive currently displays fixed placeholder content /////////////////////
      Save Presets isnt implemented yet /////////////////
*/

// TEMP PASSIVE INFO //////////////////////////////////////////////////////////////////////////////////////////////////////
// Passive icon
const PASSIVE_ICON_PATH = 'Images/Helldivers-Box-Icon.png';
// Passive title
const PASSIVE_NAME = 'PASSIVE NAME';
// Passive description.
const PASSIVE_DESCRIPTION = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';


// Initialise the info card content and it's interactions
export function initInfoCards() {

    // Find card elements 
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

    // Toggle the drawer and synchronise the arrow direction
    infoPopoutButton.addEventListener('click', () => {

        // CSS open card class is toggled and the new state is returned
        const isOpen = infoDrawer.classList.toggle('open');

        // Rotate the arrow only when the drawer has been opened
        infoArrowImg.classList.toggle('rotated', isOpen);
    });
}