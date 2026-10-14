// SIDEBAR ///////////////////////////////////////////////////////////////////////////////////////////////////////
/* Handles the open/close state of the sidebar and the active section within it, as well as equipment locking for the Helmet, Armour and Cape slots

*/

import {
    DRAWER_SECTIONS,
    appState
} from './state.js';

import { toggleSlotLock } from './gear.js';

// Attach sidebar elements and event listeners when the DOM is ready
export function initSidebar() {
    // Attach elements
    const drawer = document.getElementById('sidebarDrawer');
    const popoutButton = document.getElementById('popoutButton');
    const popoutArrowImg = popoutButton?.querySelector('img'); // For image rotation when the drawer is open/closed
    const iconButtons = document.querySelectorAll('.Sidebar-Icon-Button'); // Sidebar rail buttons
    const lockButtons = document.querySelectorAll('.Lock-Button'); // Lock buttons for the Helmet, Armour and Cape equipment slots

    // Set one drawer section and its matching rail button as active
    function setActiveSection(section) {
        // Store the selected section so the same section can be reopened later
        appState.currentSection = section;

        // Set all drawer sections to not active, except the requested section which is set to active
        document
            .querySelectorAll('.Drawer-Section')
            .forEach(element => {
                element.classList.toggle(
                    'active',
                    element.dataset.section === section
                );
            });

        // Apply the active class to the matching rail button for UI feedback
        iconButtons.forEach(button => {
            button.classList.toggle(
                'active',
                button.dataset.section === section
            );
        });
    }

    // Open the sidebar and update UI feedback
    function openSidebar(section) {
        // Select the requested drawer section before opening the panel
        setActiveSection(section);

        // Set CSS class to open
        drawer.classList.add('open');

        // Rotate the arrow img in popout button
        popoutArrowImg.classList.add('rotated');

        // Store open state in the shared application state
        appState.sidebarOpen = true;
    }

    // Close the sidebar and clear active section UI feedback
    function closeSidebar() {
        // Remove the CSS class open
        drawer.classList.remove('open');

        // Reset the arrow to its original direction
        popoutArrowImg.classList.remove('rotated');

        // Ensure that no section is marked as active when drawer is closed (to prevent CSS feedback)
        iconButtons.forEach(button => {
            button.classList.remove('active');
        });

        // Store the closed state in the shared application state
        appState.sidebarOpen = false;
    }

    // Connect all sidebar rail buttons to the same open/switch/close behaviour
    iconButtons.forEach(button => {
        // Read the section name from the button so the same handler works for every rail button
        button.addEventListener('click', () => {
            const section = button.dataset.section;

            // Clicking the active section button again will close the sidebar, while clicking a different section button will switch to that section instead
            if (appState.sidebarOpen && appState.currentSection === section) {
                closeSidebar();
            } else {
                openSidebar(section);
            }
        });
    });

    // Popout button opens/closes the sidebar, without changing current section
    // NOTE: So when sidebar is opened again, it opens to last selected section, rather than the first section in the list
    popoutButton.addEventListener('click', () => {
        if (appState.sidebarOpen) {
            closeSidebar();
        } else {
            // Reopen the last selected section, or fall back to the first drawer section in the configuration if no section has been selected yet
            openSidebar(
                appState.currentSection || DRAWER_SECTIONS[0]
            );
        }
    });

    // Connect each equipment lock button to the shared lock state and its visual icon
    lockButtons.forEach(button => {
        // Read which equipment slot this lock button belongs to
        const slot = button.dataset.slot;

        // Locate the icon so its lock/lock-open class can be changed
        const icon = button.querySelector('i');

        // Prevent the lock click from triggering any parent/sidebar events. e.g. opening/closing sidebar or switching sections
        button.addEventListener('click', event => {
            event.stopPropagation();

            // Toggle the lock state stored by the EquippedGear object
            const isLocked = toggleSlotLock(slot);

            // Add/remove the locked class so CSS can change the lock icon colour
            button.classList.toggle('locked', isLocked);

            // Show the open-lock icon when the equipment slot is unlocked
            icon.classList.toggle('fa-lock-open', !isLocked);

            // Show the closed-lock icon when the equipment slot is locked
            icon.classList.toggle('fa-lock', isLocked);

            // Find the matching drawer section so its entries can receive the locked styling
            const section = document.getElementById(`section-${slot}`);

            // Add/remove the locked class that disables pointer interaction with the section entries
            section.classList.toggle('locked', isLocked);
        });
    });
}