<script type="text/javascript">
 
// validation-simple.js
new FTable('#StudentTableContainer', {
    title: 'Student List',
    actions: {
        listAction: '/api/students',
        createAction: '/api/students/add',
        updateAction: '/api/students/update',
        deleteAction: '/api/students/delete'
    },
    fields: {
        StudentId: { key: true, list: false, create: false, edit: false },
        Name: {
            title: 'Name',
            width: '25%',
            type: 'text',
            inputAttributes: {
                required: true,
                minlength: 2
            }
        },
        Email: {
            title: 'Email',
            width: '25%',
            type: 'email',
            inputAttributes: {
                required: true
            }
        }
    },

    // Optional: Add HTML5 validation feedback
    formCreated: (data) => {
        const form = data.form;
        form.addEventListener('submit', (e) => {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
                alert('Please fix the highlighted fields.');
            }
            form.classList.add('was-validated');
        }, false);
    }
}); 
</script>
