<script type="text/javascript">
 
// master-child.js
const parentTable = new FTable('#StudentTableContainer', {
    title: 'Student List',
    paging: true,
    sorting: true,
    defaultSorting: 'Name ASC',

    actions: {
        listAction: '/api/students'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Name' },
        Email: { title: 'Email' },

        // Command column for child table toggle
        Phones: {
            title: '',
            width: '5%',
            display: (data) => {
                const img = document.createElement('img');
                img.src = 'phone-icon.png';
                img.alt = 'Phones';
                img.style.cursor = 'pointer';
                img.style.width = '16px';
                img.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const row = img.closest('tr');
                    if (row.childRow) {
                        parentTable.closeChildTable(row);
                    } else {
                        parentTable.openChildTable(row, {
                            title: `${data.record.Name} - Phone Numbers`,
                            actions: {
                                listAction: `/api/students/${data.record.StudentId}/phones`,
                                deleteAction: '/api/phones/delete',
                                updateAction: '/api/phones/update',
                                createAction: '/api/phones/create'
                            },
                            fields: {
                                PhoneId: { key: true },
                                Number: { title: 'Number' },
                                Type: { title: 'Type', options: ['Home', 'Work', 'Mobile'] }
                            }
                        });
                    }
                });
                return img;
            }
        }
    }
});
 
</script>
