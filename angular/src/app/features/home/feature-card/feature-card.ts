import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-feature-card',
  styleUrl: './feature-card.css',
  templateUrl: './feature-card.html',
})
export class FeatureCard {
  icon = input.required<string>();
  heading = input.required<string>();
  description = input.required<string>();
}
