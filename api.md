# fTable API Reference

**fTable** is used to develop **AJAX**-based **CRUD** (Create/Retrieve/Update/Delete) tables without coding **HTML** and **JavaScript**. The only required HTML tag is a simple `div` element in your page:

```html
<div id="MyTableContainer"></div>
```

To initialize a **fTable** instance, create a new `FTable` object (for example when the page is loaded):

```html
<script type="text/javascript">
    document.addEventListener('DOMContentLoaded', function () {
        const table = new FTable('#MyTableContainer', {

            // General options come here

            actions: {
                // Action definitions come here
            },
            fields: {
                // Field definitions come here
            }

            // Event handlers...
        });
    });
</script>
```

**fTable** has three types of **options**:

1. **General options**: Define the general behavior of the fTable instance.
2. **Actions**: Define how to communicate from the client to the server.
3. **Fields**: Define the structure of the record, create/edit forms, and table. A row in the table is called a "record," which must have fields like a relational database table.

> **NOTE**: When you create a fTable instance, a table is created, but no data is loaded into the table. Use the [`load` method](api_methods#load) to load data. See the [Getting Started](Getting-Started) document for detailed usage.

---

## Complete Reference

### 1. [General Options](api_general)
- [animationsEnabled](api_general#animationsenabled) *(reserved)*
- [bulkActions](api_general#bulkactions)
- [closeOnOverlayClick](api_general#closeonoverlayclick)
- [columnResizable](api_general#columnresizable)
- [columnSelectable](api_general#columnselectable)
- [columnSelectButton](api_general#columnselectbutton)
- [csvExport](api_general#csvexport)
- [defaultDateFormat](api_general#defaultdateformat)
- [defaultDateLocale](api_general#defaultdatelocale)
- [defaultSorting](api_general#defaultsorting)
- [deleteConfirmation](api_general#deleteconfirmation)
- [forcePost](api_general#forcepost)
- [gotoPageArea](api_general#gotopagearea)
- [listCache](api_general#listcache)
- [listQueryParams](api_general#listqueryparams)
- [loadingAnimationDelay](api_general#loadinganimationdelay)
- [logLevel](api_general#loglevel)
- [messages](api_general#messages)
- [multiselect](api_general#multiselect)
- [multiSorting](api_general#multisorting)
- [multiSortingCtrlKey](api_general#multisortingctrlkey)
- [openChildAsAccordion](api_general#openchildasaccordion)
- [orderResetButton](api_general#orderresetbutton)
- [paging](api_general#paging)
- [pageList](api_general#pagelist)
- [pageSize](api_general#pagesize)
- [pageSizes](api_general#pagesizes)
- [pageSizeChangeArea](api_general#pagesizechangearea)
- [printTable](api_general#printtable)
- [reorder](api_general#reorder)
- [saveUserPreferences](api_general#saveuserpreferences)
- [saveUserPreferencesMethod](api_general#saveuserpreferencesmethod)
- [searchDebounceMs](api_general#searchdebouncems)
- [selecting](api_general#selecting)
- [selectingCheckboxes](api_general#selectingcheckboxes)
- [selectOnRowClick](api_general#selectonrowclick)
- [sorting](api_general#sorting)
- [sortingResetButton](api_general#sortingresetbutton)
- [sortingInfoSelector](api_general#sortinginfoselector)
- [tableId](api_general#tableid)
- [tableResetButton](api_general#tableresetbutton)
- [title](api_general#title)
- [toolbar](api_general#toolbar)
- [toolbarreset](api_general#toolbarreset)
- [toolbarsearch](api_general#toolbarsearch)

---

### 2. [Field Options](api_fieldoptions)
- [action](api_fieldoptions#action)
- [columnResizable](api_fieldoptions#columnresizable)
- [create](api_fieldoptions#create)
- [edit](api_fieldoptions#edit)
- [dateFormat](api_fieldoptions#dateformat)
- [dateLocale](api_fieldoptions#datelocale)
- [defaultValue](api_fieldoptions#defaultvalue)
- [dependsOn](api_fieldoptions#dependson)
- [display](api_fieldoptions#display)
- [explain](api_fieldoptions#explain)
- [input](api_fieldoptions#input)
- [inputAttributes](api_fieldoptions#inputattributes)
- [inputClass](api_fieldoptions#inputclass)
- [inputTitle](api_fieldoptions#inputtitle)
- [key](api_fieldoptions#key)
- [list](api_fieldoptions#list)
- [listClass](api_fieldoptions#listclass)
- [listClassEntry](api_fieldoptions#listclassentry)
- [listClassHeader](api_fieldoptions#listclassheader)
- [listEscapeHTML](api_fieldoptions#listescapehtml)
- [noCache](api_fieldoptions#nocache)
- [options](api_fieldoptions#options)
- [placeholder](api_fieldoptions#placeholder)
- [searchable](api_fieldoptions#searchable)
- [searchAttributes](api_fieldoptions#searchattributes)
- [searchClass](api_fieldoptions#searchclass)
- [searchDateFormat](api_fieldoptions#searchdateformat)
- [searchOptions](api_fieldoptions#searchoptions)
- [searchPlaceholder](api_fieldoptions#searchplaceholder)
- [searchType](api_fieldoptions#searchtype)
- [sorting](api_fieldoptions#sorting)
- [title](api_fieldoptions#title)
- [tooltip](api_fieldoptions#tooltip)
- [type](api_fieldoptions#type)
- [visibility](api_fieldoptions#visibility)
- [width](api_fieldoptions#width)
- [SnapSelect (optional dependency)](api_fieldoptions#snapselect-optional-dependency)

---

### 3. [Actions](api_actions)
- [listAction](api_actions#listaction)
- [createAction](api_actions#createaction)
- [updateAction](api_actions#updateaction)
- [cloneAction](api_actions#cloneaction)
- [deleteAction](api_actions#deleteaction)

---

### 4. [Methods](api_methods)
Static methods:
- [FTable.waitForFieldReady](api_methods#ftablewaitforfieldready)
- [FTable.setMessages](api_methods#ftablesetmessages)
- [FTableHttpClient.get](api_methods#ftablehttpclientget)
- [FTableHttpClient.post](api_methods#ftablehttpclientpost)

Instance methods:
- [bulkDelete](api_methods#bulkdelete)
- [closeChildTable](api_methods#closechildtable)
- [deleteRecord](api_methods#deleterecord)
- [deleteRows](api_methods#deleterows)
- [deselectRow](api_methods#deselectrow)
- [destroy](api_methods#destroy)
- [editRecord](api_methods#editrecord)
- [editRecordByKey](api_methods#editrecordbykey)
- [editRecordViaAjax](api_methods#editrecordviaajax)
- [getRowByKey](api_methods#getrowbykey)
- [getSelectedRows](api_methods#getselectedrows)
- [getSortingInfo](api_methods#getsortinginfo)
- [hideColumn](api_methods#hidecolumn)
- [load](api_methods#load)
- [openChildTable](api_methods#openchildtable)
- [performCreate](api_methods#performcreate)
- [performDelete](api_methods#performdelete)
- [performUpdate](api_methods#performupdate)
- [recalcColumnWidths](api_methods#recalccolumnwidths)
- [recalcColumnWidthsOnce](api_methods#recalccolumnwidthsonce)
- [reload](api_methods#reload)
- [selectRow](api_methods#selectrow)
- [setColumnVisibility](api_methods#setcolumnvisibility)
- [showAddRecordForm](api_methods#showaddrecordform)
- [showColumn](api_methods#showcolumn)
- [showError](api_methods#showerror)
- [showInfo](api_methods#showinfo)
- [showWarning](api_methods#showwarning)
- [toggleRowSelection](api_methods#togglerowselection)
- [updateRowData](api_methods#updaterowdata)
- [updateFullRowData](api_methods#updatefullrowdata)
- [Additional public methods](api_methods#additional-public-methods)

---

### 5. [Events](api_events)
- [bulkActionComplete](api_events#bulkactioncomplete)
- [bulkActionError](api_events#bulkactionerror)
- [columnsReordered](api_events#columnsreordered)
- [formClosed](api_events#formclosed)
- [formCreated](api_events#formcreated)
- [recordAdded](api_events#recordadded)
- [recordDeleted](api_events#recorddeleted)
- [recordsLoaded](api_events#recordsloaded)
- [recordUpdated](api_events#recordupdated)
- [selectionChanged](api_events#selectionchanged)

---

### 6. [Localization](api_localization)

See the files in the localization subdir to know the format
