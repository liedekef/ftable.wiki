<script type="text/javascript">
 
    $(document).ready(function () {
 
        $('#StudentTableContainer').ftable({
            title: 'Student List',
            paging: true,
            pageSize: 10,
            sorting: true,
            defaultSorting: 'Name ASC',
            actions: {
                listAction: '/Demo/StudentList',
                deleteAction: '/Demo/DeleteStudent',
                updateAction: '/Demo/UpdateStudent',
                createAction: '/Demo/CreateStudent'
            },
            fields: {
                StudentId: {
                    key: true,
                    create: false,
                    edit: false,
                    list: false
                },
                Name: {
                    title: 'Name',
                    width: '30%'
                },
                EmailAddress: {
                    title: 'Email address',
                    list: false
                },
                Password: {
                    title: 'User Password',
                    type: 'password',
                    list: false
                },
                Gender: {
                    title: 'Gender',
                    options: { 'M': 'Male', 'F': 'Female' },
                    list: false
                },
                ContinentalId: {
                    title: 'Continental',
                    options: '/Demo/GetContinentalOptions',
                    list: false
                },
                CountryId: {
                    title: 'Country',
                    dependsOn: 'ContinentalId', //Countries depends on continentals. Thus, fTable builds cascade dropdowns!
                    options: function (data) {
                        if (data.source == 'list') {
                            //Return url of all countries for optimization. 
                            //This method is called for each row on the table and fTable caches options based on this url.
                            return '/Demo/GetCountryOptions?continentalId=0';
                        }
 
                        //This code runs when user opens edit/create form or changes continental combobox on an edit/create form.
                        //data.source == 'edit' || data.source == 'create'
                        return '/Demo/GetCountryOptions?continentalId=' + data.dependedValues.ContinentalId;
                    },
                    list: false
                },
                CityId: {
                    title: 'City',
                    width: '30%',
                    dependsOn: 'CountryId', //Cities depends on countries. Thus, fTable builds cascade dropdowns!
                    options: function (data) {
                        if (data.source == 'list') {
                            //Return url of all cities for optimization. 
                            //This method is called for each row on the table and fTable caches options based on this url.
                            return '/Demo/GetCityOptions?countryId=0';
                        }
 
                        //This code runs when user opens edit/create form or changes country combobox on an edit/create form.
                        //data.source == 'edit' || data.source == 'create'
                        return '/Demo/GetCityOptions?countryId=' + data.dependedValues.CountryId;
                    }
                },
                BirthDate: {
                    title: 'Birth date',
                    type: 'date',
                    displayFormat: 'yy-mm-dd',
                    list: false
                },
                Education: {
                    title: 'Education',
                    list: false,
                    type: 'radiobutton',
                    options: [
                        { Value: '1', DisplayText: 'Primary school' },
                        { Value: '2', DisplayText: 'High school' },
                        { Value: '3', DisplayText: 'University' }
                    ]
                },
                About: {
                    title: 'About this person',
                    type: 'textarea',
                    list: false
                },
                IsActive: {
                    title: 'Status',
                    width: '15%',
                    type: 'checkbox',
                    values: { 'false': 'Passive', 'true': 'Active' },
                    defaultValue: 'true'
                },
                RecordDate: {
                    title: 'Record date',
                    width: '25%',
                    type: 'date',
                    displayFormat: 'yy-mm-dd',
                    create: false,
                    edit: false,
                    sorting: false //This column is not sortable!
                }
            }
        });
 
        //Load student list from server
        $('#StudentTableContainer').ftable('load');
    });
 
</script>
