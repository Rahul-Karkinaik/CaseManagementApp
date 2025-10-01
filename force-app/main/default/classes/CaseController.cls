public with sharing class CaseController {
    @AuraEnabled
    public static Id createCase(String subject, String description, String priority) {
        Case c = new Case(
            Subject = subject,
            Description = description,
            Priority = priority,
            Status = 'New'
        );

        // Enable active Assignment Rule
        Database.DMLOptions dmlOpts = new Database.DMLOptions();
        dmlOpts.assignmentRuleHeader.useDefaultRule = true; // uses active assignment rule
        c.setOptions(dmlOpts);

        insert c; // Salesforce will assign case based on Priority
        return c.Id;
    }
}
