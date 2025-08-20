import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-animated-button',
  imports: [CommonModule],
  templateUrl: './animated-button.component.html',
  styleUrl: './animated-button.component.scss',
})
export class AnimatedButtonComponent {
  buttonLabel = input.required<string>();
  textColor = input<string>('');
  fullWidth = input<boolean>(false);
}
