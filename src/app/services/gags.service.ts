import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GagsService {

  jumbleString(input: string): string {
     return input
    .split(' ')
    .map(word => {
      if (word.length <= 2) return word;
      const first = word.substring(0, 1);
      const remainingLetters = word.substring(1).split('');

      for (let i = remainingLetters.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remainingLetters[i], remainingLetters[j]] = [remainingLetters[j], remainingLetters[i]];
      }
      return first + remainingLetters.join('');
    })
    .join(' ');
  }

  getRandomOption(options: string[]): string {
    return options[Math.floor(Math.random() * options.length)];
  }

  delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
