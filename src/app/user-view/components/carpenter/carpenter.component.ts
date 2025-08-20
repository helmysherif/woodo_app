import {
  Component,
  inject,
  input,
  signal,
  WritableSignal,
} from '@angular/core';
import { Carpenter } from '../../models/carpenter.model';
import { CommonModule, DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-carpenter',
  imports: [CommonModule],
  templateUrl: './carpenter.component.html',
  styleUrl: './carpenter.component.scss',
})
export class CarpenterComponent {
  carpenter = input.required<Carpenter>();
  Math = Math;
  isAddedToFavorite = signal<boolean>(false);
  direction: WritableSignal<string> = signal<string>('ltr');
  private document = inject(DOCUMENT);
  ngOnInit() {
    this.direction.set(this.document.documentElement.dir);
    // console.log(this.direction());
  }
  addToFavorite() {
    this.isAddedToFavorite.set(!this.isAddedToFavorite());
  }
}
