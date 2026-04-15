import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SurveyService } from '../../services/survey.service';
import { GagsService } from '../../services/gags.service';

@Component({
  selector: 'app-username-input',
  imports: [CommonModule, FormsModule],
  templateUrl: './username-input.html',
  styleUrl: './username-input.css',
})
export class UsernameInput {
  @Output() nextStep = new EventEmitter<void>();

  public surveyService = inject(SurveyService) ;
  public gagService = inject(GagsService) 

  firstInput: string = '';
  secondInput: string = '';
  displayName: string = '';
  attemptCount: number = 0;
  nameConfirmed: boolean = false;
  firstLocked: boolean = false;



   onFirstConfirm() {
    if (!this.firstInput.trim()) return;
    this.displayName = this.gagService.jumbleString(this.firstInput);
    this.firstLocked = true;
    this.attemptCount = 1;
    this.firstInput = this.displayName;
  }

  onSecondConfirm() {
    if (!this.secondInput.trim()) return;
    this.displayName = this.gagService.jumbleString(this.secondInput);
    this.nameConfirmed = true;
    this.surveyService.setName(this.secondInput);
    this.surveyService.setJumbledName(this.displayName);
    this.firstInput = this.displayName;
  }


  proceedToNext() {
    this.nextStep.emit();
  }
}
