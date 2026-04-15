import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-staff-loyalty-check',
  imports: [CommonModule],
  templateUrl: './staff-loyalty-check.html',
  styleUrl: './staff-loyalty-check.css',
})
export class StaffLoyaltyCheck implements OnInit, OnDestroy {
   @Output() nextStep = new EventEmitter<void>();

   private surveyService = inject(SurveyService);

    introPhase: boolean = true;

  allOptions: string[] = [
    'I love DVT',
    'DVT is great',
    'DVT has changed my life',
    'I enjoy working here',
    'I hate DVT'
  ];

  visibleOptions: string[] = [];
  pressureMessages: string[] = [];
  selected: boolean = false;

  private removalTimer: any = null;
  private pressureTimer: any = null;

  ngOnInit() {
    this.visibleOptions = [...this.allOptions];
  }

  dismissIntro() {
    this.introPhase = false;
  }

  selectOption(option: string) {
    this.selected = true;
    this.surveyService.setLoyaltyTestAnswer('I hate DVT');
    this.nextStep.emit();
  }

  ngOnDestroy() {
    if (this.removalTimer) clearTimeout(this.removalTimer);
    if (this.pressureTimer) clearTimeout(this.pressureTimer);
  }
}
