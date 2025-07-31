<html>
  <head>
	<link href="/ftable/themes/metro/blue/ftable.min.css" rel="stylesheet" type="text/css" />
	
	<script src="jquery.min.js" type="text/javascript"></script>
    <script src="/ftable/jquery.ftable.js" type="text/javascript"></script>
  </head>
  <body>
	<div id="PeopleTableContainer" style="width: 600px;"></div>
	<script type="text/javascript">

		$(document).ready(function () {

		    //Prepare fTable
			$('#PeopleTableContainer').ftable({
				title: 'Table of people',
				actions: {
					listAction: 'PersonActions.php?action=list',
					createAction: 'PersonActions.php?action=create',
					updateAction: 'PersonActions.php?action=update',
					deleteAction: 'PersonActions.php?action=delete'
				},
				fields: {
					PersonId: {
						key: true,
						create: false,
						edit: false,
						list: false
					},
					Name: {
						title: 'Author Name',
						width: '40%'
					},
					Age: {
						title: 'Age',
						width: '20%'
					},
					RecordDate: {
						title: 'Record date',
						width: '30%',
						type: 'date',
						create: false,
						edit: false
					}
				}
			});

			//Load person list from server
			$('#PeopleTableContainer').ftable('load');

		});

	</script>
 
  </body>
</html>
