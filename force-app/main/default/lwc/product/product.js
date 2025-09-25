import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import createSupportCase from '@salesforce/apex/CaseCreatorController.createSupportCase';


export default class Product extends LightningElement {

  family = [
    { label: 'Desktop', value: 'Desktop' },
    { label: 'Laptop', value: 'Laptop' },
    { label: 'Tablet', value: 'Tablet' }
  ];

  products = {
    Desktop: [
      { label: 'Desktop 1', value: 'Desktop 1' },
      { label: 'Desktop 2', value: 'Desktop 2' }
    ],
    Laptop: [
      { label: 'Laptop 1', value: 'Laptop 1' },
      { label: 'Laptop 2', value: 'Laptop 2' },
      { label: 'Laptop 3', value: 'Laptop 3' },
      { label: 'Laptop 4', value: 'Laptop 4' }
    ],
    Tablet: [
      { label: 'Tablet 1', value: 'Tablet 1' },
      { label: 'Tablet Pro', value: 'Tablet Pro' }
    ]
  };

  issues = {
    'Desktop 1': [
      { label: 'Issue 1 - Power Troubleshooting', value: 'Issue 1 - Power Troubleshooting' },
      { label: 'Issue 2 - Display Not Working', value: 'Issue 2 - Display Not Working' }
    ],
    'Desktop 2': [
      { label: 'Issue 1 - Slow Performance', value: 'Issue 1 - Slow Performance' },
      { label: 'Issue 2 - Software Installation Error', value: 'Issue 2 - Software Installation Error' }
    ],
    'Laptop 1': [
      { label: 'Issue 3 - Battery Draining Fast', value: 'Issue 3 - Battery Draining Fast' },
      { label: 'Issue 4 - Wi-Fi Connectivity Issue', value: 'Issue 4 - Wi-Fi Connectivity Issue' }
    ],
    'Laptop 2': [
      { label: 'Issue 3 - Overheating Problem', value: 'Issue 3 - Overheating Problem' },
      { label: 'Issue 4 - Driver Installation Error', value: 'Issue 4 - Driver Installation Error' }
    ],
    'Laptop 3': [
      { label: 'Issue 3 - Keyboard Not Responding', value: 'Issue 3 - Keyboard Not Responding' },
      { label: 'Issue 4 - Screen Flickering', value: 'Issue 4 - Screen Flickering' }
    ],
    'Laptop 4': [
      { label: 'Issue 3 - Performance Lagging', value: 'Issue 3 - Performance Lagging' },
      { label: 'Issue 4 - Backup & Restore Issues', value: 'Issue 4 - Backup & Restore Issues' }
    ],
    'Tablet 1': [
      { label: 'Issue 5 - Touchscreen Not Responding', value: 'Issue 5 - Touchscreen Not Responding' }
    ],
    'Tablet Pro': [
      { label: 'Issue 5 - Pen/Display Calibration Problem', value: 'Issue 5 - Pen/Display Calibration Problem' }
    ]
  };

  relevantArticles = {
    Desktop: {
      'Desktop 1': [
        {
          title: 'How to set up Desktop 1',
          description: 'This article guides you through the initial setup of Desktop 1, including connecting peripherals, installing the operating system, and running system updates.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Troubleshooting Desktop 1 power issues',
          description: 'Learn how to identify and fix common power issues with Desktop 1, such as checking the power cable, testing the power supply, and resetting the system.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Desktop 1 warranty information',
          description: 'This article provides details about the Desktop 1 warranty coverage, claim process, and how to extend your warranty if needed.',
          url: 'https://help.salesforce.com/s/'
        }
      ],
      'Desktop 2': [
        {
          title: 'Desktop 2 installation guide',
          description: 'Step-by-step instructions for installing Desktop 2, including unboxing, hardware connections, and software setup.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Fixing Desktop 2 display problems',
          description: 'Covers troubleshooting display issues such as no signal, flickering screen, and incorrect resolution on Desktop 2.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Desktop 2 software updates',
          description: 'Learn how to update system drivers and operating system patches for Desktop 2 to ensure optimal performance and security.',
          url: 'https://help.salesforce.com/s/'
        }
      ]
    },
    Laptop: {
      'Laptop 1': [
        {
          title: 'Laptop 1 battery replacement guide',
          description: 'Instructions for safely removing and replacing the Laptop 1 battery, including compatible models and safety precautions.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 1 Wi-Fi connectivity issues',
          description: 'Troubleshoot Wi-Fi connection problems on Laptop 1, including resetting the network adapter, updating drivers, and configuring router settings.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 1 troubleshooting common errors',
          description: 'This guide explains solutions to common errors on Laptop 1, such as system freezes, slow boot times, and application crashes.',
          url: 'https://help.salesforce.com/s/'
        }
      ],
      'Laptop 2': [
        {
          title: 'Laptop 2 startup problems',
          description: 'Diagnose and resolve startup issues on Laptop 2, including black screen errors, BIOS issues, and recovery options.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 2 driver installation guide',
          description: 'Step-by-step guide for installing and updating drivers on Laptop 2, including video, audio, and network drivers.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 2 overheating solutions',
          description: 'Tips to prevent and fix overheating on Laptop 2, such as cleaning vents, updating BIOS, and adjusting power settings.',
          url: 'https://help.salesforce.com/s/'
        }
      ],
      'Laptop 3': [
        {
          title: 'Laptop 3 keyboard issues',
          description: 'Troubleshoot unresponsive keys, keyboard shortcuts not working, and stuck keys on Laptop 3.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 3 screen flickering problems',
          description: 'Fix screen flickering issues on Laptop 3 by updating display drivers, adjusting refresh rates, and testing external displays.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 3 software tips and tricks',
          description: 'Boost productivity on Laptop 3 with useful software tips, including shortcuts, optimization tools, and recommended applications.',
          url: 'https://help.salesforce.com/s/'
        }
      ],
      'Laptop 4': [
        {
          title: 'Laptop 4 performance optimization',
          description: 'Learn how to optimize Laptop 4 performance through disk cleanup, disabling startup apps, and upgrading hardware.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 4 battery calibration',
          description: 'Step-by-step instructions to calibrate Laptop 4 battery for improved performance and accurate charge readings.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Laptop 4 backup and restore guide',
          description: 'Guide for backing up and restoring Laptop 4 data using built-in tools and third-party software.',
          url: 'https://help.salesforce.com/s/'
        }
      ]
    },
    Tablet: {
      'Tablet 1': [
        {
          title: 'Tablet 1 touchscreen issues',
          description: 'Fix touchscreen problems on Tablet 1, including unresponsive screens, calibration errors, and ghost touches.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Tablet 1 battery charging tips',
          description: 'Best practices for charging Tablet 1, preventing battery drain, and extending overall battery health.',
          url: 'https://help.salesforce.com/s/'
        }
      ],
      'Tablet Pro': [
        {
          title: 'Tablet Pro pen setup guide',
          description: 'Step-by-step guide to set up and configure the Tablet Pro pen, including pairing, calibration, and troubleshooting.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Tablet Pro display calibration',
          description: 'Learn how to calibrate Tablet Pro display for accurate colors and improved pen responsiveness.',
          url: 'https://help.salesforce.com/s/'
        },
        {
          title: 'Tablet Pro software troubleshooting',
          description: 'Fix common software issues on Tablet Pro, including app crashes, slow performance, and update failures.',
          url: 'https://help.salesforce.com/s/'
        }
      ]
    }
  };


  selectedFamily = '';
  selectedProduct = '';
  selectedIssue = '';

  productOptions = [];
  issueOptions = [];
  articlesToShow = [];

  productDisabled = true;
  issueDisabled = true;
  createDisabled = true;
  showArticles = false;

  handleFamilyChange(event) {
    this.selectedFamily = event.detail.value;

    if (this.selectedFamily) {
      this.productOptions = this.products[this.selectedFamily];
      this.productDisabled = false;
      
      const familyProducts = this.relevantArticles[this.selectedFamily];
        this.articlesToShow = [];
        this.showArticles = true;
        for (let product in familyProducts) {
            this.articlesToShow = this.articlesToShow.concat(familyProducts[product]);
        }

    }
  }

  handleProductChange(event) {
    this.selectedProduct = event.detail.value;

    if (this.selectedProduct) {
        this.issueOptions = this.issues[this.selectedProduct];
        this.issueDisabled = false;

        this.articlesToShow = this.relevantArticles[this.selectedFamily][this.selectedProduct] || [];
        this.showArticles = true;

    }
  }

  handleIssueChange(event) {
    this.selectedIssue = event.detail.value;
    this.createDisabled = !(this.selectedFamily && this.selectedProduct && this.selectedIssue);  
  }


  createCaseHandler(event) {
    
    if (!this.selectedFamily || !this.selectedProduct || !this.selectedIssue) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Missing Information',
                message: 'Please select all dropdowns before creating a case.',
                variant: 'warning'
            })
        );
        return;
    }
    const caseSubject = `Support Request for ${this.selectedProduct} related to ${this.selectedIssue}`;
    createSupportCase({
        subject: caseSubject,
        productFamily: this.selectedFamily,
        productName: this.selectedProduct,
        issue: this.selectedIssue
         

    })

    .then(result => {

        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Success',
                message: 'Case created successfully! Case Number: ' + result,
                variant: 'success'
            })
        );

        this.selectedFamily = '';
        this.selectedProduct = '';
        this.selectedIssue = '';

        this.productOptions = [];
        this.issueOptions = [];

        this.productDisabled = true;
        this.issueDisabled = true;
        this.createDisabled = true;

        this.articlesToShow = [];
        this.showArticles = false;
    })
    .catch(error => {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error creating case',
                message: error.body?.message || 'Unknown error',
                variant: 'error'
            })
        );
        console.error('Error creating case:', error);
    });
  }    
}

