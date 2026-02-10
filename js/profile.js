const Profile = (() => {
    const form = document.getElementById('profile-form');
    // We will dynamically get inputs later or check existence
    const editBtn = document.getElementById('edit-btn');
    const saveCancelContainer = document.getElementById('save-cancel-btns');
    const cancelBtn = document.getElementById('cancel-btn');
    const saveBtn = document.getElementById('save-btn');
    const profileNameDisplay = document.getElementById('profile-name-display');
    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const majorInput = document.getElementById('major');

    let originalValues = {};

    const toggleEditMode = (isEditing) => {
        // Only toggle validation/fields that are actually editable or exist
        const allInputs = form.querySelectorAll('input');

        allInputs.forEach(input => {
            if (isEditing) {
                // Determine which fields are editable
                // Requirement: Name is editable (or at least stored).
                // Requirement: Email is username.bitsathy.ac.in (derived, maybe read-only?)
                // Requirement: Department is CSBS always.
                // Phone is removed.

                // Let's assume only "Full Name" is editable for now, 
                // or maybe nothing is editable based on strict "CSBS always" rule?
                // The prompt says "the username i give want to display in the profile page" 
                // "remov ephone number field and the department want to be CSBS always and mail id want to be the username.bitsathy.ac.in"

                // It implies these values are SET based on login, not necessarily editable by user.
                // But "Task 7" said "Profile Page Edit Mode". 
                // I will keep Edit Mode but maybe only for "Full Name" or other future fields.
                // The specific requested fields (Email, Major) seem fixed/derived.

                if (input.id === 'full-name') {
                    input.removeAttribute('disabled');
                    originalValues[input.id] = input.value;
                }
            } else {
                input.setAttribute('disabled', 'true');
            }
        });
        if (isEditing) {
            editBtn.style.display = 'none';
            saveCancelContainer.style.display = 'flex';
            if (nameInput) nameInput.focus();
        } else {
            editBtn.style.display = 'inline-flex';
            saveCancelContainer.style.display = 'none';
        }
    };

    const loadProfileData = () => {
        const storedUsername = localStorage.getItem('lms_username') || 'User';

        // 1. Display Name
        if (profileNameDisplay) profileNameDisplay.textContent = storedUsername;
        if (nameInput) nameInput.value = storedUsername;

        // 2. Email = username.bitsathy.ac.in
        // clean username of spaces? email usually no spaces.
        const cleanUsername = storedUsername.replace(/\s+/g, '.').toLowerCase();
        if (emailInput) emailInput.value = `${cleanUsername}@bitsathy.ac.in`;

        // 3. Department (Major) = CSBS Always
        if (majorInput) majorInput.value = 'CSBS';
    };

    const handleSave = (e) => {
        e.preventDefault();
        const formInputs = form.querySelectorAll('input');
        let isValid = true;

        formInputs.forEach(input => {
            // Only validate enabled inputs
            if (!input.disabled && !input.value.trim()) isValid = false;
        });

        if (!isValid) {
            if (typeof AlertSystem !== 'undefined') {
                AlertSystem.show('All fields are required.', 'error');
            } else {
                alert('All fields are required.');
            }
            return;
        }

        // Update Display Name if changed
        if (nameInput && profileNameDisplay) {
            profileNameDisplay.textContent = nameInput.value;
            // Optionally update stored username if we consider "Full Name" check as name change
            localStorage.setItem('lms_username', nameInput.value);
            // Re-calc email? User asked for mail id to be "the username", implying the login username.
            // If we allow name change here, does email change? 
            // Usually login username is immutable. I'll wrap email logic to stick to initial login username or derived one.
            // For now, let's assume specific requirement wins: "mail id want to be the username.bitsathy.ac.in" 
        }

        toggleEditMode(false);
        if (typeof AlertSystem !== 'undefined') {
            AlertSystem.show('Profile updated successfully!', 'success');
        } else {
            alert('Profile updated successfully!');
        }
    };

    const handleCancel = () => {
        const formInputs = form.querySelectorAll('input');
        formInputs.forEach(input => {
            if (originalValues[input.id] !== undefined) {
                input.value = originalValues[input.id];
            }
        });
        toggleEditMode(false);
        if (typeof AlertSystem !== 'undefined') {
            AlertSystem.show('Changes discarded.', 'info');
        }
    };

    const init = () => {
        loadProfileData(); // Load data on init

        if (!editBtn || !saveBtn || !cancelBtn) return;
        editBtn.addEventListener('click', () => toggleEditMode(true));
        saveBtn.addEventListener('click', handleSave);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSave(e);
        });
        cancelBtn.addEventListener('click', handleCancel);
    };
    return { init };
})();
document.addEventListener('DOMContentLoaded', Profile.init);
