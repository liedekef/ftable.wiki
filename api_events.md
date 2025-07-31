# FTable API Reference - Events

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

## Event Handling in FTable

FTable uses standard event handling patterns. You can listen for events in two ways:

### Option 1: Event Callbacks in Configuration
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        formClosed: function(eventArgs) {
            // Handle form closed event
        },
        recordAdded: function(eventArgs) {
            // Handle record added event
        }
        // ... other event handlers
    }
});
```

### Option 2: Event Listeners (if supported)
```javascript
const table = new FTable('#MyTableContainer', { /*...*/ });

table.addEventListener('recordAdded', function(eventArgs) {
    // Handle record added event
});
```

---

## formClosed

This event is raised when an edit or create form dialog is closed.

### Parameters:
- **eventArgs.form**: The form as a DOM element.
- **eventArgs.formType**: Can be `'edit'` or `'create'`.
- **eventArgs.row**: The edited row (if the form is an edit form).

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        formClosed: function(eventArgs) {
            console.log('Form closed:', eventArgs.formType);
            if (eventArgs.formType === 'edit') {
                console.log('Edited row:', eventArgs.row);
            }
        }
    }
});
```

---

## formCreated

This event is raised when an edit or create form is created for a record.

### Parameters:
- **eventArgs.form**: The form as a DOM element.
- **eventArgs.formType**: Can be `'edit'` or `'create'`.
- **eventArgs.record**: The edited record (if the form is an edit form).
- **eventArgs.row**: The edited row (if the form is an edit form).

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        formCreated: function(eventArgs) {
            console.log('Form created:', eventArgs.formType);
            if (eventArgs.formType === 'edit') {
                console.log('Editing record:', eventArgs.record);
            }
            
            // You can modify the form after it's created
            const nameField = eventArgs.form.querySelector('[name="Name"]');
            if (nameField) {
                nameField.style.backgroundColor = '#f0f0f0';
            }
        }
    }
});
```

---

## recordAdded

This event is raised when a user successfully creates and saves a new record.

### Parameters:
- **eventArgs.record**: The added record.
- **eventArgs.serverResponse**: The response JSON object returned from the server.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        recordAdded: function(eventArgs) {
            console.log('New record added:', eventArgs.record);
            console.log('Server response:', eventArgs.serverResponse);
            
            // Show a custom notification
            alert('Record "' + eventArgs.record.Name + '" has been added successfully!');
        }
    }
});
```

---

## recordDeleted

This event is raised when a user successfully deletes a record.

### Parameters:
- **eventArgs.record**: The deleted record.
- **eventArgs.row**: The deleted table row.
- **eventArgs.serverResponse**: The response JSON object returned from the server.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        recordDeleted: function(eventArgs) {
            console.log('Record deleted:', eventArgs.record);
            console.log('Deleted row:', eventArgs.row);
            
            // Log the deletion
            console.log('Deleted record with ID:', eventArgs.record.PersonId);
        }
    }
});
```

---

## recordsLoaded

This event is raised when FTable loads records from the server and refreshes the table.

### Parameters:
- **eventArgs.records**: All records loaded from the server.
- **eventArgs.serverResponse**: The response JSON object returned from the server.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        recordsLoaded: function(eventArgs) {
            console.log('Records loaded:', eventArgs.records.length + ' records');
            console.log('Server response:', eventArgs.serverResponse);
            
            // Update a counter or status display
            const statusElement = document.getElementById('recordCount');
            if (statusElement) {
                statusElement.textContent = 'Showing ' + eventArgs.records.length + ' records';
            }
        }
    }
});
```

---

## recordUpdated

This event is raised when a user successfully updates a record.

### Parameters:
- **eventArgs.record**: The updated record.
- **eventArgs.row**: The updated table row.
- **eventArgs.serverResponse**: The response JSON object returned from the server.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    events: {
        recordUpdated: function(eventArgs) {
            console.log('Record updated:', eventArgs.record);
            console.log('Updated row:', eventArgs.row);
            
            // Highlight the updated row temporarily
            eventArgs.row.style.backgroundColor = '#ffffcc';
            setTimeout(function() {
                eventArgs.row.style.backgroundColor = '';
            }, 2000);
        }
    }
});
```

---

## selectionChanged

This event is raised when the selected rows on the table change.

### Parameters:
- **eventArgs.selectedRows**: Array of currently selected row elements.

### Behavior:
- Use the `selectedRows()` method to get the selected rows programmatically.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    selecting: true,
    events: {
        selectionChanged: function(eventArgs) {
            console.log('Selection changed. Selected rows:', eventArgs.selectedRows.length);
            
            // Enable/disable bulk action buttons based on selection
            const deleteButton = document.getElementById('bulkDeleteButton');
            if (deleteButton) {
                deleteButton.disabled = eventArgs.selectedRows.length === 0;
            }
            
            // Show selected record details
            if (eventArgs.selectedRows.length === 1) {
                const record = eventArgs.selectedRows[0].ftableRecord;
                console.log('Selected record:', record);
            }
        }
    }
});
```

---

## toolbarsearch

This event is raised when a search is performed using the toolbar search functionality.

### Parameters:
- **eventArgs.searchValues**: Object containing the search values for each field.
- **eventArgs.searchOptions**: Object containing the search options/operators for each field.

### Example:
```javascript
const table = new FTable('#MyTableContainer', {
    // ... other options
    toolbarsearch: true,
    events: {
        toolbarsearch: function(eventArgs) {
            console.log('Search performed:', eventArgs.searchValues);
            console.log('Search options:', eventArgs.searchOptions);
            
            // Log search activity
            const searchTerms = Object.keys(eventArgs.searchValues)
                .filter(key => eventArgs.searchValues[key])
                .map(key => key + ': ' + eventArgs.searchValues[key]);
            
            if (searchTerms.length > 0) {
                console.log('Active search terms:', searchTerms.join(', '));
            }
        }
    }
});
```

---

## Event Handling Best Practices

### 1. Error Handling
Always include error handling in your event handlers:

```javascript
const table = new FTable('#MyTableContainer', {
    events: {
        recordAdded: function(eventArgs) {
            try {
                // Your event handling code here
                console.log('Record added:', eventArgs.record);
            } catch (error) {
                console.error('Error in recordAdded event handler:', error);
            }
        }
    }
});
```

### 2. Performance Considerations
For events that fire frequently (like `selectionChanged`), consider debouncing:

```javascript
let selectionTimeout;

const table = new FTable('#MyTableContainer', {
    events: {
        selectionChanged: function(eventArgs) {
            clearTimeout(selectionTimeout);
            selectionTimeout = setTimeout(function() {
                // Debounced selection handling
                updateSelectionUI(eventArgs.selectedRows);
            }, 100);
        }
    }
});
```

### 3. Cleanup
If you're dynamically creating/destroying tables, make sure to clean up event handlers to prevent memory leaks:

```javascript
// When destroying a table
table.destroy(); // This should clean up internal event handlers

// Clean up any external references
table = null;
```