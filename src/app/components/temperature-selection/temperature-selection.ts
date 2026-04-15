import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-temperature-selection',
  imports: [CommonModule],
  templateUrl: './temperature-selection.html',
  styleUrl: './temperature-selection.css',
})
export class TemperatureSelection {
  @Output() nextStep = new EventEmitter<void>();
  private surveyService = inject(SurveyService)

  icedAttempts: number = 0;
  gagMessage: string = '';
  confirmed: boolean = false;
  confirmedValue: string = '';
  hotHidden: boolean = false;

  selectHot() {
    this.confirmedValue = 'Hot';
    this.confirmed = true;
    this.gagMessage = '';
    this.surveyService.setTemperature('Hot');
  }

  selectIced() {
    this.icedAttempts++;

    if (this.icedAttempts === 1) {
      this.gagMessage = "It's basically winter, are you trying to get sick?";
      return;
    }

    this.confirmedValue = 'Iced';
    this.confirmed = true;
    this.gagMessage = '';
    this.surveyService.setAttemptingToGetSick(true);
    this.surveyService.setTemperature('Iced');
  }

  onContainerEnter() {
    if (!this.confirmed) {
      this.hotHidden = true;
    }
  }

  onContainerLeave() {
    if (!this.confirmed) {
      this.hotHidden = false;
    }
  }


  onNext() {
      this.nextStep.emit();
    }
}
