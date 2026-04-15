import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SurveyService } from '../../services/survey.service';
import { GagsService } from '../../services/gags.service';

@Component({
  selector: 'app-caffeine-selection',
  imports: [CommonModule, FormsModule],
  templateUrl: './caffeine-selection.html',
  styleUrl: './caffeine-selection.css',
})
export class CaffeineSelection {
  @Output() nextStep = new EventEmitter<void>();

  private surveyService = new SurveyService();

  options = ['Decaf', 'Caffeinated'];
  selectedOption = signal('');
  phase = signal<'selection' | 'verification' | 'override' | 'done'>('selection');
  dvtInput = signal('');
  dvtAnswer = signal('');
  verificationSubmitted = signal(false);

  overrideMessages = [
    'System suggested option: Caffeinated',
    '+ Extra espresso shot added.',
    '(Looks like you need it)'
  ];
  displayedMessages = signal<string[]>([]);

  private timers: any[] = [];

  selectOption(option: string) {
    this.selectedOption.set(option);
    this.phase.set('verification');
    this.startAutoSubmitTimer();
  }

  startAutoSubmitTimer() {
    const autoSubmitTimer = setTimeout(() => {
      if (!this.verificationSubmitted()) {
        this.submitVerification();
      }
    }, 6500);

    this.timers.push(autoSubmitTimer);
  }

  onSubmitClick() {
    this.submitVerification();
  }

  submitVerification() {
    this.verificationSubmitted.set(true);
    this.dvtAnswer.set(this.dvtInput());
    this.phase.set('override');
    this.displayedMessages.set([]);
    this.runOverrideSequence();
  }

  runOverrideSequence() {
    const interval = 3200;

    this.overrideMessages.forEach((message, index) => {
      const t = setTimeout(() => {
        this.displayedMessages.update(messages => [...messages, message]);
      }, (index + 1) * interval);
      this.timers.push(t);
    });

    const doneTimer = setTimeout(() => {
      this.surveyService.setCaffeine('Caffeinated');
      this.surveyService.setCaffeineOverReliance(true);
      this.phase.set('done');
    }, (this.overrideMessages.length + 1) * interval);

    this.timers.push(doneTimer);
  }

  onNext() {
    this.nextStep.emit();
  }

  ngOnDestroy() {
    this.timers.forEach(t => clearTimeout(t));
  }
}