import { HiddenNotes } from "./hidden-notes";
import { SurveyResponse } from "./survey-response";

export interface AppState {
  currentStep: number;
  responses: SurveyResponse;
  hiddenNotes: HiddenNotes;
}