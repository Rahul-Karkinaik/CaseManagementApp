import { LightningElement, track } from 'lwc';
import getCases from '@salesforce/apex/CaseListController.getCases';
import { NavigationMixin } from 'lightning/navigation';
import USER_ID from '@salesforce/user/Id';

export default class CaseListWithDetails extends NavigationMixin(LightningElement) {
    @track statusFilter = '';
    @track caseNumberFilter = '';
    @track caseData = [];
    @track filteredCases = [];
    @track error;
    @track isLoggedIn = false;

    columns = [
        { label: 'Case Number', fieldName: 'CaseNumber', type: 'text' },
        { label: 'Subject', fieldName: 'Subject', type: 'text' },
        { label: 'Status', fieldName: 'Status', type: 'text' },
        { label: 'Priority', fieldName: 'Priority', type: 'text' },
        { label: 'Owner', fieldName: 'OwnerName', type: 'text' },
        {
            label: 'Created Date',
            fieldName: 'CreatedDate',
            type: 'date',
            typeAttributes: {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }
        }
    ];

    statusOptions = [
        { label: 'New', value: 'New' },
        { label: 'Working', value: 'Working' },
        { label: 'Closed', value: 'Closed' },
        { label: 'Escalated', value: 'Escalated' }
    ];

    connectedCallback() {
        this.isLoggedIn = USER_ID !== undefined;
        if (this.isLoggedIn) {
            this.fetchCases();
        }
    }

    fetchCases() {
        getCases()
            .then(result => {
                this.caseData = result.map(c => ({
                    ...c,
                    OwnerName: c.Owner?.Name
                }));
                this.filteredCases = [...this.caseData];
                this.error = undefined;
            })
            .catch(error => {
                this.error = error;
                this.caseData = [];
                this.filteredCases = [];
            });
    }

    handleStatusChange(event) {
        this.statusFilter = event.target.value;
        this.applyFilters();
    }

    handleCaseNumberChange(event) {
        this.caseNumberFilter = event.target.value;
        this.applyFilters();
    }

    applyFilters() {
        this.filteredCases = this.caseData.filter(c => {
            const statusMatch = this.statusFilter
                ? c.Status.toLowerCase().includes(this.statusFilter.toLowerCase())
                : true;
            const caseNumberMatch = this.caseNumberFilter
                ? c.CaseNumber.toLowerCase().includes(this.caseNumberFilter.toLowerCase())
                : true;
            return statusMatch && caseNumberMatch;
        });
    }

    handleRowClick(event) {
        const selectedRow = event.detail.selectedRows[0];
        if (selectedRow) {
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: selectedRow.Id,
                    objectApiName: 'Case',
                    actionName: 'view'
                }
            });
        }
    }
}
