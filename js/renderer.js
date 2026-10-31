// RENDERER //////////////////////////////////////////////////////////////////////////////////////////////////////
/* Converts the current equipment state into DOM elements for the sidebar drawers

INFO: The renderer is responsible only for displaying equipment state
*/

import { equipment } from './state.js';
import { selectGear } from './gear.js';
import { savedPresets, applyPreset } from './presets.js';

// Equipment types that contain selectable gear (NOTE: must implement presets and armour sets later)
const EQUIPMENT_SECTIONS = ['helmet', 'armour', 'cape'];

// Ensure all equipment sections have a body and entries container so the renderer can populate them
// NOTE: section must be one of the strings in EQUIPMENT_SECTIONS or DRAWER_SECTIONS
function ensureSectionBody(section) {

    // Find the drawer section created in index.html
    const sectionElement = document.getElementById(`section-${section}`);
    if (!sectionElement) return null;

    // Reuse an existing body when one has already been created
    let body = sectionElement.querySelector('.Section-Body');

    // Create the body and entries container if the section is empty
    if (!body) {
        body = document.createElement('div');
        body.className = 'Section-Body';

        // Create the entries container for the equipment entries of the section
        const entries = document.createElement('div');
        entries.className = 'Section-Entries';
        entries.id = `entries-${section}`;

        body.appendChild(entries);
        sectionElement.appendChild(body);
    }

    // Return the grid so renderSection() can populate it.
    return body.querySelector('.Section-Entries');
}

// Create a section entry for one piece of gear
export function buildEntryWrapper(section, entry, index) {

    // Get the equipment object
    const equipmentSlot = equipment[section];

    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'Entry-Wrapper';

    // Add data-index="index number" to the entry wrapper
    wrapper.dataset.index = index;

    // Add an additional div with the class Entry-Item to add the CSS border styling to the entry
    const item = document.createElement('div');
    item.className = 'Entry-Item';

    // Placeholder text is currently displayed instead of a real gear image ////////////////////////////////
    const placeholder = document.createElement('span');
    placeholder.className = 'Entry-Placeholder-Label';
    placeholder.textContent = entry.name;
    item.appendChild(placeholder);

    // Gear name is displayed underneath the entry image
    const gearLabel = document.createElement('div');
    gearLabel.className = 'Entry-Gear-Name';
    gearLabel.textContent = entry.name;

    wrapper.appendChild(item);
    wrapper.appendChild(gearLabel);

    // Preset entries apply the saved equipment combination when clicked
    if (section === 'presets') {

        wrapper.addEventListener('click', () => {

            // Apply the saved preset to all unlocked equipment slots
            applyPreset(entry);

            // Refresh the equipment UI after applying the preset
            ['helmet', 'armour', 'cape'].forEach(slot => {
                refreshEquipmentUI(slot);
            });
        });

    // Only the sections in EQUIPMENT_SECTIONS are selectable [Helmet, Armour, Cape] and will have their entries highlighted when selected
    } else if (EQUIPMENT_SECTIONS.includes(section)) {

        // Mark the entry as selected when its index matches the equipped index
        if (index === equipmentSlot.gearIndex) {
            wrapper.classList.add('selected');
        }

        // Clicking an entry changes the equipped gear and refreshes the UI
        wrapper.addEventListener('click', () => {
            selectGear(section, index);
            refreshEquipmentUI(section);
        });
    }

    return wrapper;
}

// Build one drawer's entry grid from its current gear list
// NOTE: This function uses ensureSectionBody() to create the section body and entries container if they do not already exist
//       It also uses buildEntryWrapper() to create each entry for the section's gear list
//       Displays empty Preset Section message if the section has no gear entries
export function renderSection(section) {

    // Find or create the section's entry grid
    const container = ensureSectionBody(section);
    if (!container) return;

    // Remove any previous entries before rebuilding the section
    container.innerHTML = '';

    // Get the correct list of entries for the requested section
    let sourceList;

    if (section === 'presets') {
        sourceList = savedPresets;
    } else {
        const equipmentSlot = equipment[section];

        // Stop if the section does not correspond to an equipment slot
        if (!equipmentSlot) return;

        sourceList = equipmentSlot.gearList;
    }

    // Display a message when the Presets section has no saved presets
    if (section === 'presets' && sourceList.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.className = 'Section-Empty-Message';
        emptyMsg.textContent = 'No presets saved yet.';
        container.appendChild(emptyMsg);
        return;
    }

    // Build each gear item into a DOM entry
    sourceList.forEach((entry, index) => {
        container.appendChild(
            buildEntryWrapper(section, entry, index)
        );
    });
}

// Update the selected class for all entries in one equipment section
export function refreshGridSelection(slot) {

    // Locate the drawer section associated with the equipment slot
    const section = document.getElementById(`section-${slot}`);
    if (!section) return;

    // Get the equipment object so its current index can be compared with each entry
    const equipmentSlot = equipment[slot];

    // Update every rendered entry's selected state
    section
        .querySelectorAll('.Entry-Wrapper')
        .forEach(wrapper => {
            wrapper.classList.toggle(
                'selected',
                Number(wrapper.dataset.index) === equipmentSlot.gearIndex
            );
        });
}

// Update the sidebar label for a section to match the currently equipped gear
export function updateEquippedLabel(slot) {

    // Locate the label belonging to this equipment slot
    const label = document.getElementById(`equipped-${slot}`);

    // Get the equipment object associated with this slot
    const equipmentSlot = equipment[slot];

    // Get the currently equipped item
    const entry = equipmentSlot?.gearList[equipmentSlot.gearIndex];

    // Only update the label when both the DOM element and gear item exist
    if (label && entry) {
        label.textContent = entry.name;
    }
}

// Do a visual update after one equipment slot changes
// NOTE: This function is called by the sidebar module after a gear selection or lock state change.
export function refreshEquipmentUI(slot) {

    // Update the selected entry border/class in the drawer.
    refreshGridSelection(slot);

    // Update the equipped name displayed beneath the sidebar icon.
    updateEquippedLabel(slot);
}