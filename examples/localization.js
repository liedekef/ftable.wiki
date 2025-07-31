<script type="text/javascript">
 
// localization.js
// Set Dutch translations
FTable.setMessages({
    serverCommunicationError: 'Fout bij communicatie met de server.',
    loadingMessage: 'Laden...',
    noDataAvailable: 'Geen gegevens beschikbaar!',
    addNewRecord: '+ Toevoegen',
    editRecord: 'Bewerken',
    areYouSure: 'Weet u het zeker?',
    deleteConfirmation: 'Deze gegevens worden verwijderd. Doorgaan?',
    save: 'Opslaan',
    saving: 'Bezig met opslaan',
    cancel: 'Annuleren',
    deleteText: 'Verwijderen',
    deleting: 'Bezig met verwijderen',
    error: 'Fout',
    close: 'Sluiten',
    cannotLoadOptionsFor: 'Kan opties niet laden voor veld {0}!',
    pagingInfo: 'Rij {0} tot {1} van {2}',
    canNotDeletedRecords: 'Kon {0} van {1} gegevens niet verwijderen!',
    deleteProgress: '{0} van {1} gegevens verwijderd...',
    pageSizeChangeLabel: 'Aantal rijen',
    gotoPageLabel: 'Ga naar pagina',
    sortingInfoPrefix: 'Sortering: ',
    ascending: 'Oplopend',
    descending: 'Aflopend',
    sortingInfoNone: 'Geen sortering',
    csvExport: 'CSV',
    printTable: '🖨️ Print',
    cloneRecord: 'Kloon'
});

// Initialize table (after translation)
new FTable('#StudentTableContainer', {
    title: 'Studentenlijst',
    actions: {
        listAction: '/api/students'
    },
    fields: {
        StudentId: { key: true, list: false },
        Name: { title: 'Naam' },
        Email: { title: 'E-mail' }
    }
});    
</script>
