document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('age-form');
    const birthDateInput = document.getElementById('birth-date');
    const inputWrapper = document.getElementById('date-input-wrapper');
    const errorText = document.getElementById('error-text');
    const resultText = document.getElementById('age-result-text');

    // 1. Initialize Flatpickr using formal wrapping constraints
    const picker = flatpickr("#date-input-wrapper", {
        wrap: true,                // Couples to data-input and data-toggle attributes
        dateFormat: "d/m/Y",       // Expects and outputs dates in DD/MM/YYYY format
        allowInput: true,          // Keeps typing active
        clickOpens: false,         // Prevents dropdown from opening while typing text
    });

    // Clear validation layouts immediately upon typing changes
    birthDateInput.addEventListener('input', () => {
        inputWrapper.classList.remove('error');
        errorText.textContent = "";
    });

    // Manage focus styles on container border layouts
    birthDateInput.addEventListener('focus', () => inputWrapper.classList.add('focused'));
    birthDateInput.addEventListener('blur', () => inputWrapper.classList.remove('focused'));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Read the exact string value from the DOM attribute directly.
        // This stops Flatpickr from overriding or clearing what you typed before we validate it.
        const dateString = birthDateInput.getAttribute('value') || birthDateInput.value.trim();
        
        inputWrapper.classList.remove('error');
        errorText.textContent = "";
        resultText.innerHTML = "";

        // Field Empty Validation Check
        if (!dateString) {
            inputWrapper.classList.add('error');
            errorText.textContent = "This field is required";
            return;
        }

        // Parse using Luxon expecting the designated custom DD/MM/YYYY format rules
        const DateTime = luxon.DateTime;
        let birthDate = DateTime.fromFormat(dateString, "dd/MM/yyyy");

        // Fallback: If Luxon can't parse it because it's a fallback ISO format (YYYY-MM-DD)
        if (!birthDate.isValid) {
            birthDate = DateTime.fromISO(dateString);
        }

        // Check for dates past today
        const today = DateTime.now().startOf('day');
        if (birthDate.isValid && birthDate > today) {
            inputWrapper.classList.add('error');
            errorText.textContent = "Must be in the past";
            return;
        }

        // Fallback catch if the string isn't an empty field but still can't make a date
        if (!birthDate.isValid) {
            inputWrapper.classList.add('error');
            errorText.textContent = "This field is required";
            return;
        }

        // Calculations run if validation checks pass
        const diff = today.diff(birthDate, ['years', 'months', 'days']).toObject();

        const totalYears = Math.floor(diff.years || 0);
        const totalMonths = Math.floor(diff.months || 0);
        const totalDays = Math.floor(diff.days || 0);

        // Display descriptive output sentence matching layout requirements
        resultText.innerHTML = `You are <strong>${totalYears}</strong> years, <strong>${totalMonths}</strong> months, and <strong>${totalDays}</strong> days old.`;
    });
});