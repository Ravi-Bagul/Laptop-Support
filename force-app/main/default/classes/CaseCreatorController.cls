public with sharing class CaseCreatorController {
    @AuraEnabled
    public static String createSupportCase(String subject, String productFamily, String productName, String issue) {
        Case newCase = new Case();
        newCase.Subject = subject;
        newCase.Origin = 'Web';
        newCase.Status = 'New';
        
        newCase.Product_Family__c = productFamily;
        newCase.Product_Name__c = productName;
        newCase.Issue__c = issue;

        insert newCase;
        newCase = [SELECT CaseNumber FROM Case WHERE Id = :newCase.Id LIMIT 1];

        return newCase.CaseNumber;
    }
}
