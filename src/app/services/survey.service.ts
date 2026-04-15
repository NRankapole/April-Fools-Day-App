import { Injectable } from '@angular/core';
import { SurveyResponse } from '../models/survey-response';
import { HiddenNotes } from '../models/hidden-notes';

@Injectable({
  providedIn: 'root',
})
export class SurveyService {
  userResponses: SurveyResponse = {
    name: '',
    jumbledName: '',
    drinkChoice: '',
    caffeine: '',
    milk: '',
    sweetness: 0,
    temperature: '',
    addOns: [],
    specialInstructions: '',
    loyaltyTestAnswer: ''
  }

  hiddenNotes: HiddenNotes = {
    caffeineOverReliance: false,
    attemptingToGetSick: false,
    ignoredRecommendations: false,
    negativeScores: []
  }

  // USER RESPONSES
  setName(value: string) {
    this.userResponses.name = value;
  }

  setJumbledName(value: string) {
    this.userResponses.jumbledName = value;
  }

  setDrinkChoice(value: string) {
    this.userResponses.drinkChoice = value;
  }

  setCaffeine(value: string) {
    this.userResponses.caffeine = value;
  }

  setMilk(value: string) {
    this.userResponses.milk = value;
  }

  setSweetness(value: number) {
    this.userResponses.sweetness = value;
  }

  setTemperature(value: string) {
    this.userResponses.temperature = value;
  }

  setAddOns(value: string[]) {
    this.userResponses.addOns = value;
  }

  setSpecialInstructions(value: string) {
    this.userResponses.specialInstructions = value;
  }

  setLoyaltyTestAnswer(value: string) {
    this.userResponses.loyaltyTestAnswer = value;
  }

  //Hidden notes
  setCaffeineOverReliance(value: boolean) {
    this.hiddenNotes.caffeineOverReliance = value;
  }

  setAttemptingToGetSick(value: boolean) {
    this.hiddenNotes.attemptingToGetSick = value;
  }

  setIgnoredRecommendations(value: boolean) {
    this.hiddenNotes.ignoredRecommendations = value;
  }

  setNegativeScores(value: number[]) {
    this.hiddenNotes.negativeScores = value;
  }

  getUserResponse<K extends keyof SurveyResponse>(key: K): SurveyResponse[K] {
    return this.userResponses[key];
  }

  getHiddenNotes(): HiddenNotes {
    return this.hiddenNotes;
  }


  reset() {
    this.userResponses = {
      name: '',
      jumbledName: '',
      drinkChoice: '',
      caffeine: '',
      milk: '',
      sweetness: 0,
      temperature: '',
      addOns: [],
      specialInstructions: '',
      loyaltyTestAnswer: ''
    };

    this.hiddenNotes = {
      caffeineOverReliance: false,
      attemptingToGetSick: false,
      ignoredRecommendations: false,
      negativeScores: []
    };
  }
}
