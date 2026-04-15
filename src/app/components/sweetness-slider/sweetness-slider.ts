import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sweetness-slider',
  imports: [CommonModule, FormsModule],
  templateUrl: './sweetness-slider.html',
  styleUrl: './sweetness-slider.css',
})
export class SweetnessSlider {
  @Output() nextStep = new EventEmitter<void>();
  private surveyService = inject(SurveyService)

  sliderValue: number = 5;
  gagMessage: string = '';
  locked: boolean = false;
  overrideComplete: boolean = false;

  onConfirm() {
    this.locked = true;

    if (this.sliderValue > 5) {
      this.gagMessage = "Let's be mindful of our sugar intake.";
      this.sliderValue = Math.floor(Math.random() * 5) + 1;
    } else if (this.sliderValue < 5) {
      this.gagMessage = 'Live a little.';
      this.sliderValue = Math.floor(Math.random() * 5) + 6;
    }

    this.surveyService.setSweetness(this.sliderValue);
    this.overrideComplete = true;
  }

  onNext() {
    this.surveyService.setSweetness(this.sliderValue);
    this.nextStep.emit();
  }
}
