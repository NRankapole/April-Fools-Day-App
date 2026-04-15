import { Injectable, inject } from '@angular/core';
import { SurveyService } from './survey.service';

@Injectable({
  providedIn: 'root',
})
export class UserResponseRecorderService {
  private surveyService = inject(SurveyService)

  generateReport(): string[] {
    const notes = this.surveyService.getHiddenNotes();
    const responses = this.surveyService.userResponses;

    const messages: string[] = [
      'Preparing report…',
      'Compiling responses…',
      'Attaching notes…'
    ];

    // Add notes based on what was triggered
    if (notes.caffeineOverReliance) {
      messages.push('- Over-reliance on caffeine detected');
    }
    if (notes.attemptingToGetSick) {
      messages.push('- Attempting to get sick detected');
    }
    if (notes.ignoredRecommendations) {
      messages.push('- Ignored recommendations');
    }
    if (responses.loyaltyTestAnswer === 'I hate DVT') {
      messages.push('- Negative sentiment detected');
    }

    messages.push('Sending to Rose…');

    return messages;
  }

  // Format all responses into a readable string
  formatResponses(): string {
    const response = this.surveyService.userResponses;
    return `
Name: ${response.name}
Beverage: ${response.drinkChoice}
Caffeine: ${response.caffeine}
Milk: ${response.milk}
Sweetness: ${response.sweetness}/10
Temperature: ${response.temperature}
Add-ons: ${response.addOns.join(', ') || 'None'}
Loyalty: ${response.loyaltyTestAnswer}
    `;
  }

}
