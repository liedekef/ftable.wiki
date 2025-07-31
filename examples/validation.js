<script type="text/javascript">
// validation-advanced.js
new FTable('#StudentTableContainer', {
    title: 'Student List',
    actions: {
        listAction: '/api/students',
        createAction: '/api/students/add'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Name', type: 'text' },
        Age: { title: 'Age', type: 'number', inputAttributes: { min: 16, max: 120 } },
        Email: { title: 'Email', type: 'email' }
    },

    formCreated: (data) => {
        const form = data.form;
        const ageInput = form.querySelector('[name="Age"]');
        const emailInput = form.querySelector('[name="Email"]');

        // Custom validation logic
        form.addEventListener('submit', (e) => {
            let isValid = true;

            // Age must be > 18 for certain actions
            if (ageInput && parseInt(ageInput.value) < 18) {
                FTable.showFormError(ageInput, 'Student must be at least 18');
                isValid = false;
            }

            if (!isValid) {
                e.preventDefault();
            }
        });

        // Real-time validation
        if (ageInput) {
            ageInput.addEventListener('input', () => {
                FTable.clearFormError(ageInput);
            });
        }
    }
});

// Helper (add to FTable or use standalone)
FTable.showFormError = (input, message) => {
    FTable.clearFormError(input);
    input.classList.add('is-invalid');
    const error = document.createElement('div');
    error.className = 'fTable-error-message';
    error.textContent = message;
    input.parentNode.appendChild(error);
};

FTable.clearFormError = (input) => {
    input.classList.remove('is-invalid');
    const error = input.parentNode.querySelector('.fTable-error-message');
    if (error) error.remove();
}; 
</script>
