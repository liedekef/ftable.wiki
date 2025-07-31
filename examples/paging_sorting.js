<script type="text/javascript">
 
// paging-sorting.js
new FTable('#StudentTableContainer', {
    title: 'Student List',
    paging: true,
    pageSize: 10,
    pageSizes: [10, 25, 50],
    sorting: true,
    multiSorting: true,
    defaultSorting: 'Name ASC',
    gotoPageArea: 'combobox', // or 'textbox'
    pageSizeChangeArea: true,

    actions: {
        listAction: '/api/students'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Name', sorting: true },
        Email: { title: 'Email' },
        CityId: {
            title: 'City',
            options: '/api/cities',
            sorting: false
        }
    }
});

</script>
