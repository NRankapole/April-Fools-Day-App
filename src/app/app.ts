import { Component, signal, OnInit, inject } from '@angular/core';

import { AddOnsSelection } from './components/add-ons-selection/add-ons-selection';
import { CaffeineSelection } from './components/caffeine-selection/caffeine-selection';
import { DrinkSelection } from './components/drink-selection/drink-selection';
import { FinalSequence } from './components/final-sequence/final-sequence';
import { MilkSelection } from './components/milk-selection/milk-selection';
import { Rickroll } from './components/rickroll/rickroll';
import { SpecialInstructions } from './components/special-instructions/special-instructions';
import { StaffLoyaltyCheck } from './components/staff-loyalty-check/staff-loyalty-check';
import { SweetnessSlider } from './components/sweetness-slider/sweetness-slider';
import { TemperatureSelection } from './components/temperature-selection/temperature-selection';
import { UsernameInput } from './components/username-input/username-input';
import { Welcome } from './components/welcome/welcome';

import { SurveyService } from './services/survey.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    AddOnsSelection,
    CaffeineSelection,
    DrinkSelection,
    FinalSequence,
    MilkSelection,
    Rickroll,
    SpecialInstructions,
    StaffLoyaltyCheck,
    SweetnessSlider,
    TemperatureSelection,
    UsernameInput,
    Welcome,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('april-fools-app');

  currentStep: number = 1;

  public surveyService = inject(SurveyService)

  ngOnInit() {
    console.log('App initialized at step 1');
  }


  nextStep() {
    this.currentStep += 1;
    window.scrollTo(0, 0);
  }

    goToStep(step: number) {
    this.currentStep = step;
    window.scrollTo(0, 0);
  }

  resetApp() {
    this.currentStep = 1;
    this.surveyService.reset();
    window.scrollTo(0, 0);
  }
}
