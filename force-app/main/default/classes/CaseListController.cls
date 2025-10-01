public with sharing class CaseListController {
    @AuraEnabled(cacheable=true)
    public static List<Case> getCases() {
        return [
            SELECT Id, CaseNumber, Subject, Description, Status, Priority, CreatedDate, Owner.Name
            FROM Case
            ORDER BY CreatedDate DESC
        ];
    }
}
