<script type="text/javascript">
 
 
// filtering.js
new FTable('#StudentTableContainer', {
    title: 'Student List',
    actions: {
        listAction: '/api/students'
    },
    // Enable search toolbar
    toolbarsearch: true,
    // Optional: add reset button
    toolbarreset: true,

    fields: {
        StudentId: { key: true, list: false },
        Name: {
            title: 'Name',
            searchable: true
        },
        Email: {
            title: 'Email',
            type: 'email',
            searchable: true
        },
        Gender: {
            title: 'Gender',
            width: '13%',
            options: { 'M': 'Male', 'F': 'Female' },
            searchable: true
        },
        CityId: {
            title: 'City',
            width: '12%',
            options: '/api/cities',
            searchable: true
        },
        BirthDate: {
            title: 'Birth date',
            width: '15%',
            type: 'date',
            searchable: true
        },
        IsActive: {
            title: 'Status',
            width: '12%',
            type: 'checkbox',
            values: { 'false': 'Passive', 'true': 'Active' },
            searchable: true
        }
    },
    // Optional: Customize search behavior
    listQueryParams: function() {
        return {
            includeInactive: false
        };
    }
});

</script>
