import { LightningElement, track } from 'lwc';
import createCase from '@salesforce/apex/CaseController.createCase';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class CaseCreator extends LightningElement {
    @track showModal = false;
    @track subject = '';
    @track description = '';
    @track priority = '';

    priorityOptions = [
        { label: 'High', value: 'High' },
        { label: 'Medium', value: 'Medium' },
        { label: 'Low', value: 'Low' }
    ];
//This is comment
    openModal() {
        this.showModal = true;
    }

    closeModal() {
        this.showModal = false;
        this.subject = '';
        this.description = '';
        this.priority = '';
    }

    handleSubjectChange(event) {
        this.subject = event.target.value;
    }

    handleDescriptionChange(event) {
        this.description = event.target.value;
    }

    handlePriorityChange(event) {
        this.priority = event.detail.value;
    }

    handleSave() {
        createCase({
            subject: this.subject,
            description: this.description,
            priority: this.priority
        })
            .then(result => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Case created successfully! Id: ' + result,
                        variant: 'success'
                    })
                );
                this.closeModal();
            })
            .catch(error => {
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error creating case',
                        message: error.body.message,
                        variant: 'error'
                    })
                );
            });
    }
}
