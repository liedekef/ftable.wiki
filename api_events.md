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