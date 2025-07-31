# fTable API Reference - Events

## Events

- [formClosed](#formclosed)
- [formCreated](#formcreated)
- [recordAdded](#recordadded)
- [recordDeleted](#recorddeleted)
- [recordsLoaded](#recordsloaded)
- [recordUpdated](#recordupdated)
- [selectionChanged](#selectionchanged)
- [toolbarsearch](#toolbarsearch)

---

## formClosed

This event is raised when an edit or create form dialog is closed.

### Parameters:
- **data.form**: The form as a jQuery selection.
- **data.formType**: Can be `'edit'` or `'create'`.
- **data.row**: The edited row (if the form is an edit form).

---

## formCreated

This event is raised when an edit or create form is created for a record.

### Parameters:
- **data.form**: The form as a jQuery selection.
- **data.formType**: Can be `'edit'` or `'create'`.
- **data.record**: The edited record (if the form is an edit form).
- **data.row**: The edited row (if the form is an edit form).

---

## recordAdded

This event is raised when a user successfully creates and saves a new record.

### Parameters:
- **data.record**: The added record.
- **data.serverResponse**: The response JSON object returned from the server.

---

## recordDeleted

This event is raised when a user successfully deletes a record.

### Parameters:
- **data.record**: The deleted record.
- **data.row**: The deleted table row.
- **data.serverResponse**: The response JSON object returned from the server.

---

## recordsLoaded

This event is raised when fTable loads records from the server and refreshes the table.

### Parameters:
- **data.records**: All records loaded from the server.
- **data.serverResponse**: The response JSON object returned from the server.

---

## recordUpdated

This event is raised when a user successfully updates a record.

### Parameters:
- **data.record**: The updated record.
- **data.row**: The updated table row.
- **data.serverResponse**: The response JSON object returned from the server.

---

## selectionChanged

This event is raised when the selected rows on the table change.

### Behavior:
- Use the `selectedRows` method to get the selected rows.

