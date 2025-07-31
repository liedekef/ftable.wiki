<script type="text/javascript">
 
// cascaded-dropdown.js
new FTable('#EmployeeTableContainer', {
    title: 'Employee List',
    actions: {
        listAction: '/api/employees'
    },
    fields: {
        EmployeeId: { key: true, list: false },
        Name: { title: 'Name' },
        CompanyId: {
            title: 'Company',
            options: '/api/companies',
            dependsOn: null // Master field
        },
        DepartmentId: {
            title: 'Department',
            options: function(params) {
                const companyId = params.dependedValues.CompanyId;
                if (!companyId) return [];
                return `/api/departments?company=${companyId}`;
            },
            dependsOn: 'CompanyId' // Depends on Company
        },
        RoleId: {
            title: 'Role',
            options: function(params) {
                const departmentId = params.dependedValues.DepartmentId;
                if (!departmentId) return [];
                return `/api/roles?department=${departmentId}`;
            },
            dependsOn: 'DepartmentId' // Depends on Department
        }
    },

    formCreated: async (data) => {
        // Wait for RoleId to load after Department changes
        await FTable.waitForFieldReady('RoleId', data.form);

        // Now safe to read data attributes or pre-fill
        const roleSelect = data.form.querySelector('[name="RoleId"]');
        if (roleSelect && roleSelect.dataset.autoSelectFirst === 'true') {
            roleSelect.selectedIndex = 1;
            roleSelect.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}); 
</script>
