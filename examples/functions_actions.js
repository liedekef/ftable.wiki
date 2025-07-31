<script type="text/javascript">
     
let cachedCityOptions = null;

new FTable('#StudentTableContainer', {
    title: 'Student List',
    actions: {
        listAction: '/api/students'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Name' },
        CityId: {
            title: 'City',
            width: '15%',
            options: async function(params) {
                if (cachedCityOptions) {
                    return cachedCityOptions;
                }
                const response = await fetch('/api/cities');
                const data = await response.json();
                if (data.Result === 'OK') {
                    cachedCityOptions = data.Options || data.options || data;
                    return cachedCityOptions;
                } else {
                    throw new Error(data.Message || 'Failed to load cities');
                }
            }
        },
        BirthDate: {
            title: 'Birth date',
            width: '15%',
            type: 'date'
        },
        Education: {
            title: 'Education',
            list: false,
            type: 'radiobutton',
            options: {
                '1': 'Primary school',
                '2': 'High school',
                '3': 'University'
            }
        }
    }
});
</script>
