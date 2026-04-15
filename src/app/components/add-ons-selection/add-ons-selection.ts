import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-add-ons-selection',
  imports: [CommonModule],
  templateUrl: './add-ons-selection.html',
  styleUrl: './add-ons-selection.css',
})
export class AddOnsSelection {
   @Output() nextStep = new EventEmitter<void>();

    addOns: { name: string; recommended: boolean }[] = [
    { name: 'Cinnamon Dust', recommended: false },
    { name: 'Protein Powder', recommended: false },
    { name: 'Vanilla Syrup', recommended: false },
    { name: 'Collagen Supplement', recommended: true },
    { name: 'Charcoal Infusion', recommended: false },
    { name: 'Wheatgrass Shot', recommended: false },
    { name: 'None', recommended: false },
  ];

  selectedAddOn: string = '';
  assignedAddOn: string = '';
  gagMessage: string = '';
  confirmed: boolean = false;

  replacementOptions: string[] = [
    'Charcoal Infusion',
    'Wheatgrass Shot',
    'Protein Powder'
  ];

  private surveyService= inject(SurveyService) 

  selectAddOn(addOn: { name: string; recommended: boolean }) {
    this.selectedAddOn = addOn.name;

    if (addOn.name === 'None') {
      this.assignedAddOn = 'Charcoal Infusion';
      this.gagMessage = '';
      this.surveyService.setAddOns([this.assignedAddOn]);
      this.confirmed = true;
      return;
    }

    if (addOn.recommended) {
      this.assignedAddOn = this.getRandomReplacement();
      this.gagMessage = "Sorry. This option is reserved for employees who know what 'DVT' stands for.";
      this.surveyService.setIgnoredRecommendations(true);
      this.surveyService.setAddOns([this.assignedAddOn]);
      this.confirmed = true;
      return;
    }

    this.assignedAddOn = this.getRandomReplacement();
    this.gagMessage = "Interesting. You ignored my recommendation.";
    this.surveyService.setIgnoredRecommendations(true);
    this.surveyService.setAddOns([this.assignedAddOn]);
    this.confirmed = true;
  }

  getRandomReplacement(): string {
    const index = Math.floor(Math.random() * this.replacementOptions.length);
    return this.replacementOptions[index];
  }


  onNext() {
    this.nextStep.emit();
  }
}
