# FTable API Reference - General Options

- [addRecordButton](#addrecordbutton)
- [ajaxSettings](#ajaxsettings)
- [animationsEnabled](#animationsenabled)
- [columnResizable](#columnresizable)
- [columnSelectable](#columnselectable)
- [csvDelimiter](#csvdelimiter)
- [csvExport](#csvexport)
- [csvExportButton](#csvexportbutton)
- [defaultDateFormat](#defaultdateformat)
- [defaultDateLocale](#defaultdatelocale)
- [defaultSorting](#defaultsorting)
- [deleteConfirmation](#deleteconfirmation)
- [dialogShowEffect](#dialogshoweffect)
- [dialogHideEffect](#dialoghideeffect)
- [formDialogWidth](#formdialogwidth)
- [gotoPageArea](#gotopagearea)
- [listQueryParams](#listqueryparams)
- [loadingAnimationDelay](#loadinganimationdelay)
- [logLevel](#loglevel)
- [messages](#messages)
- [multiselect](#multiselect)
- [multiSorting](#multisorting)
- [multiSortingCtrlKey](#multisortingctrlkey)
- [openChildAsAccordion](#openchildasaccordion)
- [paging](#paging)
- [pageList](#pagelist)
- [pageSize](#pagesize)
- [pageSizes](#pagesizes)
- [pageSizeChangeArea](#pagesizechangearea)
- [printExtraStyles](#printextrastyles)
- [printMode](#printmode)
- [printTable](#printtable)
- [printTableButton](#printtablebutton)
- [roomForSortableIcon](#roomforsortableicon)
- [saveUserPreferences](#saveuserpreferences)
- [saveUserPreferencesMethod](#saveuserpreferencesmethod)
- [selecting](#selecting)
- [selectingCheckboxes](#selectingcheckboxes)
- [selectOnRowClick](#selectonrowclick)
- [showCloseButton](#showclosebutton)
- [sorting](#sorting)
- [sortingInfoSelector](#sortinginfoselector)
- [tableId](#tableid)
- [tableReset](#tablereset)
- [title](#title)
- [toolbar](#toolbar)
- [toolbarreset](#toolbarreset)
- [toolbarsearch](#toolbarsearch)

---

## How to Set General Options

General options are set when creating a new FTable instance. Unlike the jQuery version, there's no need to set global prototype options - each instance is configured independently.

### Setting Options for a FTable Instance
Set options in FTable initialization code. For example, to disable column resizing:

```javascript
document.addEventListener('DOMContentLoaded', function() {
    const table = new FTable('#MyTableContainer', {
        columnResizable: false, // Disable column resizing
        animationsEnabled: true,
        title: 'My Data Table',
        // Other options...
        actions: {
            listAction: '/api/data'
        },
        fields: {
            // Field definitions...
        }
    });
});
```

### Creating a Configuration Template
If you want to reuse the same configuration across multiple tables, you can create a template:

```javascript
const defaultFTableConfig = {
    columnResizable: false,
    animationsEnabled: false,
    csvExport: true,
    printTable: true,
    ajaxSettings: {
        type: 'GET',
        headers: {
            'X-Requested-With': 'XMLHttpRequest'
        }
    }
};

// Usage
const table1 = new FTable('#Table1', {
    ...defaultFTableConfig,
    title: 'Users Table',
    actions: { listAction: '/api/users' },
    fields: { /* user fields */ }
});

const table2 = new FTable('#Table2', {
    ...defaultFTableConfig,
    title: 'Products Table',
    actions: { listAction: '/api/products' },
    fields: { /* product fields */ }
});
```

---

## List of General Options

### addRecordButton
- **Type**: DOM Element or CSS Selector
- **Default**: Auto-generated link
- **Description**: A DOM element or CSS selector that can be used instead of the '+ add new record' link. Using this you can set any element on the page to open the 'add new record' dialog. If not provided, a button will be created on the toolbar.
- **Dependency**: Does nothing and generates nothing on the toolbar if the action [createAction](api_actions#createaction) is not defined.

**Example:**
```javascript
const table = new FTable('#MyTableContainer', {
    addRecordButton: '#customAddButton', // Use existing button
    // or
    addRecordButton: document.getElementById('customAddButton'), // Direct DOM reference
    // ... other options
});
```

---

### ajaxSettings
- **Type**: Object
- **Default**:
  ```javascript
  ajaxSettings: {
      type: 'POST',
      headers: {
          'Content-Type': 'application/json'
      }
  }
  ```
- **Description**: Defines default options for all AJAX requests performed by FTable. Similar to fetch() options or XMLHttpRequest settings.

**Example:**
```javascript
const table = new FTable('#MyTableContainer', {
    ajaxSettings: {
        type: 'POST',
        headers: {
            'Authorization': 'Bearer ' + authToken,
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        },
        credentials: 'include' // Include cookies
    },
    // ... other options
});
```

---

### animationsEnabled
- **Type**: Boolean
- **Default**: `true`
- **Description**: Indicates whether FTable shows animations when creating, updating, or deleting a row.

---

### csvDelimiter
- **Type**: String
- **Default**: `;`
- **Description**: The delimiter used for CSV exports.

---

### csvExport
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether FTable should provide CSV export functionality. If the option `csvExportButton` is not provided, a button will be created on the toolbar. The text of that button can be changed by the localization string `csvExport`. The CSV delimiter can be changed by the option `csvDelimiter`.

---

### csvExportButton
- **Type**: DOM Element or CSS Selector
- **Default**: None
- **Description**: A DOM element or CSS selector that can be used instead of the automatically generated CSV export button on the toolbar. Using this you can set any element on the page to trigger the CSV export. If not provided, a button will be created on the toolbar if the option `csvExport` is set to true.

---

### columnResizable
- **Type**: Boolean
- **Default**: `true`
- **Description**: Indicates whether FTable allows users to resize data columns by dragging.

---

### columnSelectable
- **Type**: Boolean
- **Default**: `true`
- **Description**: Indicates whether FTable allows users to show/hide data columns by right-clicking the table header.

---

### defaultDateFormat
- **Type**: String
- **Default**: `'yy-mm-dd'`
- **Description**: Default format of a date field if a datepicker is detected (fdatepicker, flatpickr, jQueryUI datepicker) is present. See the format of the accordingly detected datepicker. If no datepicker is detected, this value is ignored, but see `defaultDateLocale`.

---

### defaultDateLocale
- **Type**: String
- **Default**: None
- **Description**: Default locale used to display values for a field of type 'date' in case no specific datepicker is used **or** to translate date strings in case of a detected datepicker. Example: `'nl-BE'` or `'en-US'`.
  Default is empty, meaning your browser locale is used if no specific datepicker is used (the same format as the input datepicker then).
  For datepickers (fdatepicker, flatpickr, jQueryUI datepicker): this is used to translate date strings, not formatting.

---

### defaultSorting
- **Type**: String
- **Default**: None
- **Description**: Default sorting of the table. Example: `'Name ASC'` or `'Name DESC'`.

---

### deleteConfirmation
- **Type**: Boolean or Function
- **Default**: `true`
- **Description**: Controls the delete confirmation process. If true, the confirmation text is taken from the localization option messages.deleteConfirmation. If a function, it can customize the confirmation message and behavior.

**Function example:**
```javascript
const table = new FTable('#MyTableContainer', {
    deleteConfirmation: function(data) {
        data.deleteConfirmMessage = 'Are you sure to delete person ' + data.record.Name + '?';
        // You can also set data.cancel = true to prevent deletion
        // Or data.deleteConfirm = false to skip confirmation dialog
    },
    // ... other options
});
```

Function argument properties:
- **row**: A DOM element for the deleting row.
- **record**: Actual deleting record. For example, you can get Name property of record as data.record.Name.
- **cancel**: You can set data.cancel to true to cancel delete process (default value is false).
- **cancelMessage**: If you cancelled delete process, you can show a message to user that explains cancellation reason.
- **deleteConfirm**: A boolean value indicates whether to show a delete confirmation message or not (default value is true).
- **deleteConfirmMessage**: If confirmation enabled, you can set a custom confirmation message.

---

### formDialogWidth
- **Type**: CSS Width String
- **Default**: `''`
- **Description**: A CSS width that changes the auto-width of the create/edit dialog to something else.

**Example:**
```javascript
const table = new FTable('#MyTableContainer', {
    formDialogWidth: '800px',
    // or
    formDialogWidth: '50%',
    // or
    formDialogWidth: '50vw',
    // ... other options
});
```

---

### gotoPageArea
- **Type**: String
- **Default**: `'combobox'`
- **Description**: Determines how to show the 'go to page' input. Possible values:
  - `'combobox'`: Show a combobox with all pages.
  - `'textbox'`: Show a text box.
  - `'none'`: Do not show the input.

---

### listQueryParams
- **Type**: Object or Function
- **Default**: Empty object
- **Description**: A list of parameters to be used on every load call.

**Examples:**
```javascript
// Static parameters
const table = new FTable('#MyTableContainer', {
    listQueryParams: {
        'action': "my_action",
        'other_param': "other_value"
    },
    // ... other options
});

// Dynamic parameters (evaluated on each load)
const table = new FTable('#MyTableContainer', {
    listQueryParams: function() {
        return {
            'action': "my_action",
            'search_person': document.getElementById('search_person').value,
            'search_groups': document.getElementById('search_groups').value
        };
    },
    // ... other options
});
```

---

### loadingAnimationDelay
- **Type**: Integer
- **Default**: `500`
- **Description**: Delay (in milliseconds) before showing the 'loading...' animation.

---

### logLevel
- **Type**: string or integer
- **Default**: `warning`
- **Description**: limit fTable console messages to the mentioned level. Possible values:
  - `'debug'`
  - `'info'`
  - `'warn'`
  - `'error'`

---

### messages
- **Type**: Object
- **Description**: Used to localize fTable. See [localization](api_localization).

---

### multiselect
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable allows users to select multiple rows at once.

---

### multiSorting
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable allows users to sort by multiple columns. If this option is set to true, User can perform multiple sorting by holding CTRL key, see [multiSortingCtrlKey](#multisortingctrlkey).  
If user selects multiple column for sorting, fTable sends column names seperated by comma as like 'Name DESC,BirthDay ASC'. See [listAction](api_actions#listaction) for more information.

---

### multiSortingCtrlKey
- **Type**: Boolean
- **Default**: `true`
- **Description**: If true you need to hold down the Ctrl-key for multi-column sorting. If false, you need to select/deselect the columns for multisort by clicking on those.

---

### openChildAsAccordion
- **Type**: Boolean
- **Default**: `false`
- **Description**: If `true`, fTable automatically closes other open child tables when a new one is opened.

---

### paging
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable uses paging. See [listAction](api_actions#listaction) for more information.

---

### pageList
- **Type**: String
- **Default**: `'normal'`
- **Description**: Determines the type of page list. Possible values:
  - `'minimal'`: Show only first, previous, next, and last links.
  - `'normal'`: Show page numbers in addition to 'minimal'.

---

### pageSize
- **Type**: Number
- **Default**: `10`
- **Description**: Number of rows per page. pageSize option can be changed later as like below:
```javascript
$('#MyTableContainer').ftable('option', 'pageSize', 20);
```

---

### pageSizes
- **Type**: Array of Numbers
- **Default**: `[10, 25, 50, 100, 250, 500]`
- **Description**: Determines the options in the 'page size change combobox'.

---

### pageSizeChangeArea
- **Type**: Boolean
- **Default**: `true`
- **Description**: Determines whether the 'page size change combobox' is visible.

---

### printExtraStyles
- **Type**: String
- **Default**: none
- **Description**: extra CSS (inline) to be added to the print dialog if you want to change the print layout

---

### printMode
- **Type**: String
- **Default**: `iframe`
- **Description**: Which method should be used to open the print dialog. Possible values: `iframe` or `popup`

---

### printTable
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable should do provide print Table functionality. If the option printTableButton is not provided, a button will be created on the toolbar. The text of that button can be changed by the localisation string printTable.

---

### printTableButton
- **Type**: jQuery object
- **Default**: none
- **Description**: A jQuery object that can be used instead of the automatically generated print export button on the toolbar. Using this you can set any element on the page to trigger the print action. If not provided, a button will be created on the toolbar if the option printTable is set to true.

---

### roomForSortableIcon
- **Type**: Boolean
- **Default**: `true`
- **Description**: adds some room next to the column title, so the sortable icon has room to appear next to the text

---

### saveUserPreferences
- **Type**: Boolean
- **Default**: `true`
- **Description**: Indicates whether fTable saves/loads user preferences (e.g., resized columns).  
Saving/restoring preferences are based on a hashed value that is generated using [tableId](#tableid), all column names and total column count. So, changing columns will change the hash and user preferences are reset.

---

### saveUserPreferencesMethod
- **Type**: String
- **Default**: `localstorage`
- **Description**: Indicates how fTable saves/loads user preferences. Possible values:
  - `'localstorage'`: Store user preferences in browser local storage (default and preferred)
  - `'cookie'`: Store user preferences in cookies. You need to load the jQuery [js-cookie](https://github.com/js-cookie/js-cookie) plugin first for this to work

---

### selecting
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable allows users to select rows.

---

### selectingCheckboxes
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable shows a checkbox column for selecting rows.

---

### selectOnRowClick
- **Type**: Boolean
- **Default**: `true`
- **Description**: Indicates whether users can select a row by clicking anywhere on it.
  If a row contains a clickable element (like a link, button, ..), clicking on that element also selects the row if this option is set. If you want to prevent the row select in this case, give the element the class "norowselectonclick".

---

### showCloseButton
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable shows a close button for the table.

---

### sorting
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether fTable allows sorting.

---

### sortingInfoReset
- **Type**: Boolean
- **Default**: `True`
- **Description**: If true, a button will be shown next to the sorting info to reset the sorting to its default. Only works if sortingInfoSelector is set.

---

### sortingInfoSelector
- **Type**: String
- **Default**: `''`
- **Description**: if not empty, it should be a jquery selector where the current applied table sorting will be displayed. The localized messages sortingInfoPrefix and sortingInfoSuffix are used too.

---

### tableId
- **Type**: String
- **Default**: None
- **Description**: A unique identifier for the table, used for saving/restoring user preferences.

---

### tableReset
- **Type**: Boolean
- **Default**: `false`
- **Description**: If true, a button will be shown next to the sorting info to reset the complete table to its default settings. Only works if sortingInfoSelector is set.

---

### title
- **Type**: String
- **Default**: None
- **Description**: A string shown at the top of the table.

---

### toolbar
- **Type**: Object
- **Default**:
  ```javascript
  toolbar: {
      items: []
  }
  ```
- **Description**: Controls the fTable toolbar and its items. By default, no items are on the toolbar. fTable adds the 'Add new record' item if you define [createAction](api_actions#createaction), the CSV export item (see [csvExport](#csvexport) and/or the print item (see [printTable](#printtable)). Using this option, you can add custom items

Example:
```javascript
toolbar: {
    items: [{
        icon: '/images/excel.png',
        text: 'Export to Excel',
        click: function () {
            // Custom code...
        }
    }]
}
```
icon, text and click are optional. But you must define 'icon' and/or 'text', otherwise fTable can not show the toolbar item. In the click function, you can write your custom javascript codes.  

You can also use some additional options for each toolbar item:  

cssClass: Used to add custom css classes to toolbar item.  
tooltip: Used to set a tool tip for this item. fTable sets HTML 'title' attribute.

The items added via the toolbar option are added before any items added by fTable itself. 

---

### toolbarreset
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether the toolbar should show the seach reset button. If '`toolbarsearch`' is not set, this setting is ognored

---

### toolbarsearch
- **Type**: Boolean
- **Default**: `false`
- **Description**: Indicates whether the toolbar should show a seach form per field. This can be overriden per field via the '`searchable`' option

This passes the params 'q' and 'opt' to the listAction url. A simple example in php on how to use these:
```php
    global $pdo;

    $q = $_POST['q'] ?? [];
    $opt = $_POST['opt'] ?? [];
    $where = '';
    $params = [];

    // Validate and process search parameters
    if (!empty($q) && is_array($q) && is_array($opt) && count($q) === count($opt)) {
        foreach ($opt as $i => $field) {
            $where_array[] = "`" . str_replace("`", "``", $field) . "` LIKE ?";
            $params[] = '%' . addcslashes($q[$i], '%\\') . '%';
        }
    }

    if (!empty($where_array)) {
            $where = ' WHERE ' . implode(' AND ', $where_array);
    }
    ....
    $stmt->execute([$params]);
```

