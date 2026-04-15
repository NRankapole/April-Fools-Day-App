import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-milk-selection',
  imports: [CommonModule],
  templateUrl: './milk-selection.html',
  styleUrl: './milk-selection.css',
})
export class MilkSelection {
   @Output() nextStep = new EventEmitter<void>();

   milkOptions: { name: string; disabled: boolean }[] = [
    { name: 'Whole Milk', disabled: false },
    { name: 'Skim Milk', disabled: false },
    { name: 'Oat Milk', disabled: false },
    { name: 'Almond Milk', disabled: false },
    { name: 'Soy Milk', disabled: false },
    { name: 'None', disabled: false },
  ];

  selectedOption: string = '';

  public surveyService= inject(SurveyService);

  selectMilkOption(option: { name: string; disabled: boolean }) {
    this.selectedOption = option.name;
    this.milkOptions.forEach(milk => {
      if (milk.name !== option.name) milk.disabled = true;
    });
    this.surveyService.setMilk(option.name);
  }

  onNext() {
    this.nextStep.emit();
  }
}
