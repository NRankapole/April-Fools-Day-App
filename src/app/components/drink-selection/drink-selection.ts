import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-drink-selection',
  imports: [CommonModule],
  templateUrl: './drink-selection.html',
  styleUrl: './drink-selection.css',
})
export class DrinkSelection {
   @Output() nextStep = new EventEmitter<void>();
   private surveyService = inject(SurveyService)

    drinks: { name: string; disabled: boolean }[] = [
    { name: 'Coffee', disabled: false },
    { name: 'Tea', disabled: false },
    { name: 'Hot Chocolate', disabled: false },
    { name: 'Juice', disabled: false },
    { name: 'Water', disabled: false },
    { name: 'Energy Drinks', disabled: false },
    { name: 'Herbal Infusion', disabled: false },
    { name: 'Smoothie', disabled: false },
  ];

  selectedDrink: string = '';
  rejectionMessage: string = '';
  confirmed: boolean = false;

  selectDrink(drink: { name: string; disabled: boolean }) {
    if (drink.disabled) return;

    if (drink.name === 'Coffee') {
      this.selectedDrink = 'Coffee';
      this.rejectionMessage = '';
      this.confirmed = true;
       this.drinks.forEach(drink => {
        if (drink.name !== 'Coffee') drink.disabled = true;
      });
      this.surveyService.setDrinkChoice('Coffee');
    } else {
      this.rejectionMessage = "We didn't quite catch that. Try again.";
      drink.disabled = true;
    }
  }
   
  onNext() {
    this.nextStep.emit();
  }
}
