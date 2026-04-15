import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-special-instructions',
  imports: [CommonModule],
  templateUrl: './special-instructions.html',
  styleUrl: './special-instructions.css',
})
export class SpecialInstructions {
  @Output() nextStep = new EventEmitter<void>();

  private surveyService = inject(SurveyService)

  interrupted: boolean = false;

  onFocus() {
    this.interrupted = true;
    this.surveyService.setSpecialInstructions('N/A');
  }

  onNext() {
    this.nextStep.emit();
  }
}
