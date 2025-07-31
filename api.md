# fTable API Reference

**fTable** is used to develop **AJAX**-based **CRUD** (Create/Retrieve/Update/Delete) tables without coding **HTML** and **JavaScript**. The only required HTML tag is a simple `div` element in your page:

```html
<div id="MyTableContainer"></div>
```

To initialize a **fTable** instance, you can call the `ftable` method in the `ready` event of the `document`:

```javascript
<script type="text/javascript">
    $(document).ready(function () {        	
       $('#MyTableContainer').ftable({
            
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
- [addRecordButton](api_general#addrecordbutton)
- [ajaxSettings](api_general#ajaxsettings)
- [animationsEnabled](api_general#animationsenabled)
- [columnResizable](api_general#columnresizable)
- [columnSelectable](api_general#columnselectable)
- [csvDelimiter](api_general#csvdelimiter)
- [csvExport](api_general#csvexport)
- [csvExportButton](api_general#csvexportbutton)
- [defaultDateFormat](api_general#defaultdateformat)
- [defaultDateLocale](api_general#defaultdatelocale)
- [defaultSorting](api_general#defaultsorting)
- [deleteConfirmation](api_general#deleteconfirmation)
- [dialogShowEffect](api_general#dialogshoweffect)
- [dialogHideEffect](api_general#dialoghideeffect)
- [gotoPageArea](api_general#gotopagearea)
- [jqueryuiTheme](api_general#jqueryuitheme)
- [loadingAnimationDelay](api_general#loadinganimationdelay)
- [logLevel](api_general#loglevel)
- [messages](api_general#messages)
- [multiselect](api_general#multiselect)
- [multiSorting](api_general#multisorting)
- [multiSortingCtrlKey](api_general#multisortingctrlkey)
- [openChildAsAccordion](api_general#openchildasaccordion)
- [paging](api_general#paging)
- [pageList](api_general#pagelist)
- [pageSize](api_general#pagesize)
- [pageSizes](api_general#pagesizes)
- [printExtraStyles](api_general#printxxtrastyles)
- [printMode](api_general#printmode)
- [printTable](api_general#printtable)
- [printTableButton](#printtablebutton)
- [pageSizeChangeArea](api_general#pagesizechangearea)
- [saveUserPreferences](api_general#saveuserpreferences)
- [saveUserPreferencesMethod](api_general#saveuserpreferencesmethod)
- [selecting](api_general#selecting)
- [selectingCheckboxes](api_general#selectingcheckboxes)
- [selectOnRowClick](api_general#selectonrowclick)
- [showCloseButton](api_general#showclosebutton)
- [sorting](api_general#sorting)
- [sortingInfoReset](api_general#sortinginforeset)
- [sortingInfoSelector](api_general#sortinginfoselector)
- [tableId](api_general#tableid)
- [tableReset](api_general#tablereset)
- [title](api_general#title)
- [toolbar](api_general#toolbar)
- [toolbarreset](api_general#toolbarreset)
- [toolbarsearch](api_general#toolbarsearch)
- [unAuthorizedRequestRedirectUrl](api_general#unauthorizedrequestredirecturl)

---

### 2. [Field Options](api_fieldoptions)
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
- [inputEscapeHTML](api_fieldoptions#inputescapehtml)
- [inputTitle](api_fieldoptions#inputtitle)
- [key](api_fieldoptions#key)
- [list](api_fieldoptions#list)
- [listClass](api_fieldoptions#listclass)
- [listClassEntry](api_fieldoptions#listclassentry)
- [listClassHeader](api_fieldoptions#listclassheader)
- [listEscapeHTML](api_fieldoptions#listescapehtml)
- [options](api_fieldoptions#options)
- [optionsSorting](api_fieldoptions#optionssorting)
- [placeholder](api_fieldoptions#placeholder)
- [searchable](api_fieldoptions#searchable)
- [sorting](api_fieldoptions#sorting)
- [title](api_fieldoptions#title)
- [toolbarOptions](api_fieldoptions#toolbaroptions)
- [type](api_fieldoptions#type)
- [visibility](api_fieldoptions#visibility)
- [width](api_fieldoptions#width)

---

### 3. [Actions](api_actions)
- [listAction](api_actions#listaction)
- [createAction](api_actions#createaction)
- [updateAction](api_actions#updateaction)
- [cloneAction](api_actions#cloneaction)
- [deleteAction](api_actions#deleteaction)

---

### 4. [Methods](api_methods)
- [addRecord](api_methods#addrecord)
- [closeChildRow](api_methods#closechildrow)
- [closeChildTable](api_methods#closechildtable)
- [changeColumnVisibility](api_methods#changecolumnvisibility)
- [deleteRecord](api_methods#deleterecord)
- [deleteRows](api_methods#deleterows)
- [deselectRows](api_methods#deselectrows)
- [destroy](api_methods#destroy)
- [editRecordByKey](api_methods#editrecordbykey)
- [editRecordViaAjax](api_methods#editrecordviaajax)
- [getChildRow](api_methods#getchildrow)
- [getRowByKey](api_methods#getrowbykey)
- [getSortingInfo](api_methods#getsortinginfo)
- [invertRowSelection](api_methods#invertrowselection)
- [isChildRowOpen](api_methods#ischildrowopen)
- [load](api_methods#load)
- [openChildRow](api_methods#openchildrow)
- [openChildTable](api_methods#openchildtable)
- [recalcColumnWidths](api_methods#recalccolumnwidths)
- [recalcColumnWidthsOnce](api_methods#recalccolumnwidthsonce)
- [reload](api_methods#reload)
- [resetSorting](#api_methodsresetsorting)
- [resetTable](#api_methodsresettable)
- [selectedRows](api_methods#selectedrows)
- [selectRows](api_methods#selectrows)
- [showCreateForm](api_methods#showcreateform)
- [updateRecord](api_methods#updaterecord)

---

### 5. [Events](api_events)
- [closeRequested](api_events#closerequested)
- [formClosed](api_events#formclosed)
- [formCreated](api_events#formcreated)
- [formSubmitting](api_events#formsubmitting)
- [loadingRecords](api_events#loadingrecords)
- [recordAdded](api_events#recordadded)
- [recordDeleted](api_events#recorddeleted)
- [recordsLoaded](api_events#recordsloaded)
- [recordUpdated](api_events#recordupdated)
- [rowInserted](api_events#rowinserted)
- [rowsRemoved](api_events#rowsremoved)
- [rowUpdated](api_events#rowupdated)
- [selectionChanged](api_events#selectionchanged)

---

### 6. [Localization](api_localization)
