import { Component, inject, input } from '@angular/core';
import { Set } from '../../models/set.model';
import { CommonModule, DOCUMENT } from '@angular/common';
import { AnimatedButtonComponent } from '../animated-button/animated-button.component';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';

@Component({
  selector: 'app-set',
  imports: [CommonModule, AnimatedButtonComponent, RatingStarsComponent],
  templateUrl: './set.component.html',
  styleUrl: './set.component.scss',
})
export class SetComponent {
  set = input.required<Set>();
  private document = inject(DOCUMENT);
  direction: 'ltr' | 'rtl' = 'ltr';
  ngOnInit() {
    const dir = this.document.documentElement.dir;
    this.direction = dir === 'rtl' ? 'rtl' : 'ltr';
  }
  toggleFavorite() {
    this.set().isFavorite = !this.set().isFavorite;
  }
}
