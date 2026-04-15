import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output, signal } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-final-sequence',
  imports: [CommonModule],
  templateUrl: './final-sequence.html',
  styleUrl: './final-sequence.css',
})
export class FinalSequence implements OnInit {
  @Output() nextStep = new EventEmitter<void>();

  private surveyService = inject(SurveyService)

  notes = this.surveyService.hiddenNotes;
  loyaltyAnswer = signal<string>('');
  displayedMessages = signal<string[]>([]);
  sequenceComplete = signal<boolean>(false);

  private allMessages: string[] = [];
  private timers: any[] = [];
  private messageIndex = 0;

  ngOnInit() {
    this.loyaltyAnswer.set(this.surveyService.getUserResponse('loyaltyTestAnswer'));
    this.buildMessages();
    this.displaySequence();
  }

  buildMessages() {
    this.allMessages.push('Preparing report…');
    this.allMessages.push('Compiling responses…');
    this.allMessages.push('Attaching notes…');

    if (this.notes.caffeineOverReliance) {
      this.allMessages.push('— Over-reliance on caffeine detected.');
    }
    if (this.notes.attemptingToGetSick) {
      this.allMessages.push('— Employee may be attempting to get sick to avoid work.');
    }
    if (this.notes.ignoredRecommendations) {
      this.allMessages.push('— Ignored recommended add-on. (Rude)');
    }
    if (this.loyaltyAnswer() === 'I hate DVT') {
      this.allMessages.push('— Employee stated that they "Hate DVT".');
    }

    this.allMessages.push('Sending final report to: Rosemary Allen Richards…');
  }

  displaySequence() {
    this.displayNextMessage();
  }

  displayNextMessage() {
    if (this.messageIndex < this.allMessages.length) {
      const message = this.allMessages[this.messageIndex];

      this.displayedMessages.update(messages => [...messages, message]);
      this.messageIndex++;

      const timer = setTimeout(() => {
        this.displayNextMessage();
      }, 5000);

      this.timers.push(timer);
    } else {
      this.sequenceComplete.set(true);
    }
  }

  onNext() {
    this.nextStep.emit();
  }

  ngOnDestroy() {
    this.timers.forEach(t => clearTimeout(t));
  }
}