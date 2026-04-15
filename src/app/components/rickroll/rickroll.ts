import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { SurveyService } from '../../services/survey.service';

@Component({
  selector: 'app-rickroll',
  imports: [CommonModule],
  templateUrl: './rickroll.html',
  styleUrl: './rickroll.css',
})
export class Rickroll implements OnInit {
  @Output() nextStep = new EventEmitter<void>();

  jumbledName: string = '';
  linkClicked: boolean = false;

  private surveyService = inject(SurveyService);

  ngOnInit() {
    this.jumbledName = this.surveyService.getUserResponse('jumbledName');
  }

  onViewResults() {
    this.linkClicked = true;
    window.open('https://youtu.be/dQw4w9WgXcQ?si=TNE0C8IfsjLc2w94', '_blank');
  }

  onNext() {
    this.nextStep.emit();
  }
}
