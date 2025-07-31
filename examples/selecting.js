<script type="text/javascript">
 
// selecting.js
const table = new FTable('#StudentTableContainer', {
    title: 'Student List',
    selecting: true,
    multiselect: true,
    actions: {
        listAction: '/api/students'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Name' },
        Email: { title: 'Email' }
    }
});

// Handle selection
table.on('selectionChanged', (e) => {
    const selectedRows = table.getSelectedRows();
    const selectedList = document.getElementById('SelectedRowList');
    selectedList.innerHTML = '';

    if (selectedRows.length > 0) {
        selectedRows.forEach(row => {
            const record = row.recordData;
            selectedList.innerHTML += `
                <b>Name:</b> ${record.Name}<br>
                <b>Email:</b> ${record.Email}<br><br>
            `;
        });
    } else {
        selectedList.innerHTML = 'No row selected!';
    }
});

// Optional: Select rows programmatically
// table.selectRows([key1, key2]);

</script>
